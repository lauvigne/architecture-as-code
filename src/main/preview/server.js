const { readFile } = require('node:fs/promises')
const { watch } = require('node:fs')
const { createServer } = require('node:http')
const { extname, join, sep } = require('node:path')
const { spawn } = require('node:child_process')
const { openProject, ProjectError } = require('./project')

const host = '127.0.0.1'
const plain = 'text/plain; charset=utf-8'
const assets = new Map([
  ['/', ['index.html', 'text/html; charset=utf-8']],
  ...['preview', 'viewer'].map((name) => [`/${name}.css`, [`${name}.css`, 'text/css; charset=utf-8']]),
  ...['preview', 'preview-worker', 'architecture-markdown', 'c4-renderer', 'archimate-renderer', 'archimate-import']
    .map((name) => [`/${name}.js`, [`${name}.js`, 'text/javascript; charset=utf-8']]),
])
const imageTypes = new Map(Object.entries({
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.gif': 'image/gif', '.webp': 'image/webp', '.avif': 'image/avif', '.ico': 'image/x-icon',
  '.bmp': 'image/bmp', '.apng': 'image/apng', '.tiff': 'image/tiff',
}))

function send(response, status, type, body, extra) {
  response.writeHead(status, {
    'Content-Type': type,
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    'Content-Security-Policy': type === 'image/svg+xml' ? "sandbox; default-src 'none'; style-src 'unsafe-inline'" :
      "default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' blob:; connect-src 'self'; worker-src 'self'; frame-ancestors 'none'; base-uri 'none'",
    ...extra,
  })
  response.end(body)
}

async function startPreview(root) {
  const project = await openProject(root)
  const clients = new Set()
  const dependencies = new Map()
  let files = project.initial
  let dirty = false
  let revision = 0
  let closing = false
  let watcher, pollTimer
  let polling = false

  function notify(file, tree) {
    dirty ||= tree
    const data = JSON.stringify({ file, tree, revision: ++revision })
    for (const client of clients) client.write(`data: ${data}\n\n`)
  }

  async function poll() {
    if (closing || polling) return
    polling = true
    try {
      const old = new Map(files.files.map((file) => [file.path, file.version]))
      const next = await project.tree()
      for (const { path, version } of next.files) {
        if (old.get(path) !== version) notify(path, !old.has(path))
        old.delete(path)
      }
      for (const path of old.keys()) notify(path, true)
      files = next
      dirty = false
      for (const [file, version] of dependencies) {
        const current = await project.fileVersion(file)
        if (dependencies.get(file) === version && current !== version) {
          dependencies.set(file, current)
          notify(file, false)
        }
      }
    } catch {
      for (const client of clients) client.write('event: watch-error\ndata: Surveillance des fichiers indisponible.\n\n')
    } finally {
      polling = false
    }
  }

  function fallback() {
    if (pollTimer || closing) return
    watcher?.close()
    pollTimer = setInterval(poll, 350)
  }

  try {
    watcher = watch(project.root, { recursive: true }, (event, filename) => {
      const file = filename?.split(sep).join('/') || ''
      if (file.split('/').some((part) => part.toLowerCase() === '.git')) return
      notify(file, event === 'rename' || !filename)
    })
    watcher.on('error', fallback)
  } catch {
    fallback()
  }

  const server = createServer(async (request, response) => {
    if (request.headers.host !== `${host}:${server.address().port}` || request.method !== 'GET' ||
        request.headers['sec-fetch-site'] === 'cross-site') {
      send(response, 403, plain, 'Accès refusé.')
      return
    }
    try {
      const { pathname, searchParams } = new URL(request.url, `http://${request.headers.host}`)
      if (assets.has(pathname)) {
        const [file, type] = assets.get(pathname)
        send(response, 200, type, await readFile(join(__dirname, file)))
        return
      }
      if (pathname === '/api/events') {
        if (closing) throw new ProjectError(503, 'Aperçu en cours d’arrêt.')
        response.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-store' })
        response.write(`event: ready\ndata: ${revision}\n\n`)
        clients.add(response)
        response.on('close', () => clients.delete(response))
        return
      }
      if (pathname === '/api/tree') {
        if (dirty) {
          const current = revision
          const scanned = await project.tree()
          if (revision === current) {
            files = scanned
            dirty = false
          }
          send(response, 200, 'application/json', JSON.stringify(scanned))
        } else send(response, 200, 'application/json', JSON.stringify(files))
        return
      }
      const kind = { '/api/document': 'document', '/api/image': 'image', '/api/model': 'model' }[pathname]
      if (!kind) throw new ProjectError(404, 'Ressource introuvable.')
      const file = searchParams.get('file') || ''
      const type = kind === 'image' ? imageTypes.get(extname(file).toLowerCase()) : plain
      if (!type) throw new ProjectError(415, 'Type de ressource indisponible.')
      if (kind === 'model' && !dependencies.has(file)) dependencies.set(file, null)
      const { bytes, canonical, version } = await project.read(file, kind)
      if (kind === 'model') dependencies.set(file, version)
      send(response, 200, type, bytes, { 'X-Preview-Path': encodeURIComponent(canonical) })
    } catch (error) {
      const missing = ['ENOENT', 'ENOTDIR'].includes(error.code)
      const message = error.status ? error.message : missing ? 'Ressource introuvable.' : 'Impossible de lire la ressource.'
      send(response, error.status || (missing ? 404 : 500), plain, message)
    }
  })
  function close() {
    closing = true
    watcher?.close()
    clearInterval(pollTimer)
    for (const client of clients) client.end()
    server.close()
    server.closeAllConnections()
  }
  await new Promise((resolve, reject) => {
    server.once('error', reject)
    server.listen(0, host, resolve)
  }).catch((error) => {
    close()
    throw error
  })
  return { close, url: `http://${host}:${server.address().port}/` }
}

async function launchPreview(root) {
  const { close, url } = await startPreview(root)
  console.log(url)
  process.once('SIGINT', close)
  if (process.env.BROWSER === 'none') return
  const opener = { darwin: 'open', win32: 'explorer.exe' }[process.platform] || 'xdg-open'
  const browser = spawn(opener, [url], { stdio: 'ignore', windowsHide: true })
  const failed = () => console.error('Ouverture automatique impossible. Ouvrez l’URL dans votre navigateur.')
  browser.on('error', failed)
  browser.on('exit', (code) => {
    if (code && process.platform !== 'win32') failed()
  })
  browser.unref()
}

module.exports = { startPreview, launchPreview }
