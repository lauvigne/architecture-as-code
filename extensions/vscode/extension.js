const fs = require('node:fs')
const path = require('node:path')
const { fileURLToPath, pathToFileURL } = require('node:url')
const vscode = require('vscode')
const { compile, hasView } = require('./architecture-markdown')
const engines = { c4: require('./c4-renderer'), archimate: require('./archimate-renderer') }

function inside(root, file) {
  const relative = path.relative(root, file)
  return relative !== '..' && !relative.startsWith('..' + path.sep) && !path.isAbsolute(relative)
}

function activate(context) {
  const cache = new Map()
  let refreshTimer
  function refresh() {
    clearTimeout(refreshTimer)
    refreshTimer = setTimeout(() => vscode.commands.executeCommand('markdown.preview.refresh'), 50)
  }
  function forget(key) {
    const entry = cache.get(key)
    cache.delete(key)
    for (const watcher of entry?.watchers.values() || []) watcher.close()
  }
  function invalidate(document) {
    if (document.uri.scheme !== 'file') return
    for (const [key, entry] of cache)
      if (entry.files.has(document.uri.fsPath)) {
        forget(key)
        refresh()
      }
  }
  context.subscriptions.push(
    vscode.workspace.onDidChangeTextDocument(({ document }) => invalidate(document)),
    vscode.workspace.onDidCloseTextDocument((document) => {
      forget(document.uri.toString())
      invalidate(document)
    }),
    { dispose() {
      for (const key of cache.keys()) forget(key)
      clearTimeout(refreshTimer)
    } },
  )

  function load(uri, key, input) {
    forget(key)
    const entry = { input, files: new Set(), watchers: new Map() }
    cache.set(key, entry)
    const base = uri.scheme === 'file' ? pathToFileURL(uri.fsPath).href : undefined
    const folder = vscode.workspace.getWorkspaceFolder(uri)?.uri
    function watch(file) {
      entry.files.add(file)
      const directory = path.dirname(file)
      if (cache.get(key) !== entry || entry.watchers.has(directory)) return
      const changed = (name) => {
        if (cache.get(key) !== entry || (name && !entry.files.has(path.join(directory, name)))) return
        forget(key)
        refresh()
      }
      try {
        const watcher = fs.watch(directory, (_event, name) => changed(name))
        watcher.on('error', () => {
          watcher.close()
          entry.watchers.delete(directory)
        })
        entry.watchers.set(directory, watcher)
      } catch {
        // La lecture rendra compte d’un dossier manquant ou inaccessible.
      }
    }
    compile(input, {
      base,
      engines,
      importer: () => require('./archimate-import'),
      async read(url) {
        const target = new URL(url)
        if (!vscode.workspace.isTrusted || folder?.scheme !== 'file' || target.protocol !== 'file:' || target.host)
          throw Error('Les inclusions exigent un dossier local ouvert et approuvé.')
        const file = fileURLToPath(target)
        if (!inside(folder.fsPath, file)) throw Error('Inclusion hors du dossier de travail.')
        watch(file)
        const [root, realFile] = await Promise.all([fs.promises.realpath(folder.fsPath), fs.promises.realpath(file)])
        if (!inside(root, realFile)) throw Error('Inclusion hors du dossier de travail.')
        if (!(await fs.promises.stat(realFile)).isFile()) throw Error('Fichier ordinaire attendu.')
        watch(realFile)
        const open = vscode.workspace.textDocuments.find((doc) =>
          doc.uri.scheme === 'file' && [file, realFile].includes(doc.uri.fsPath) && doc.isDirty)
        const bytes = open ? Buffer.from(open.getText()) : await fs.promises.readFile(realFile)
        return /\.(archimate|xml)$/i.test(file) ? bytes : bytes.toString('utf8')
      },
    }).then(({ parts }) => {
      entry.views = new Map(parts.filter((part) => part.scene).map(({ line, type, model, view, spec }) =>
        [line - 1, { type, model, view, spec }]))
    }).catch((error) => {
      entry.error = error.message
    }).finally(() => {
      if (cache.get(key) === entry) refresh()
    })
    return entry
  }

  return {
    extendMarkdownIt(md) {
      const isView = (token) => token.type === 'fence' && /^(c4|archimate)$/.test(token.info.trim())
      md.core.ruler.push('architecture_as_code', (state) => {
        const blocks = state.tokens.filter(isView)
        if (blocks.length && hasView(state.src))
          for (const block of blocks) {
            block.meta ??= {}
            block.meta.architectureSource = state.src
          }
      })
      const original = md.renderer.rules.fence
      md.renderer.rules.fence = (tokens, index, options, env, self) => {
        const token = tokens[index]
        const fallback = original(tokens, index, options, env, self)
        const input = token.meta?.architectureSource
        const uri = env?.currentDocument
        if (!input || !uri || !env.resourceProvider || !vscode.workspace.isTrusted) return fallback
        const key = uri.toString()
        let entry = cache.get(key)
        if (entry?.input !== input) entry = load(uri, key, input)
        const line = token.map[0]
        const view = entry.views?.get(line)
        if (view?.type === token.info.trim()) {
          const payload = md.utils.escapeHtml(JSON.stringify(view))
          return `<div class="code-line" data-line="${line}" data-ac-aac-view="${payload}">${fallback}</div>\n`
        }
        if (entry.error)
          return fallback + `<p role="status">Architecture · ${md.utils.escapeHtml(entry.error)}</p>\n`
        return fallback
      }
      return md
    },
  }
}

module.exports = { activate }
