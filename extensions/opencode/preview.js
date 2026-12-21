// Ce module reste indépendant du DOM et des API Node.
const engines = { c4: require('./c4-renderer.js'), archimate: require('./archimate-renderer.js') }
const outlineText = require('./outlines.js')
/** @typedef {{source:string, image?:never} | {image:ImageId, title:string, ratio:number}} Item */
/** @param {string} file @param {string} parent */

function resolvePath(file, parent) {
  if (/^(?:[/\\]|[a-z]+:)|[\\\0?#]/i.test(file) || !/\.(json|archimate|xml)$/i.test(file))
    throw Error('Chemin relatif attendu : ' + file)
  const segments = parent.split('/').slice(0, -1)
  for (const item of file.split('/')) {
    if (item === '..') {
      if (!segments.length) throw Error('Chemin hors projet : ' + file)
      segments.pop()
    } else if (item && item !== '.') segments.push(item)
  }
  return segments.join('/')
}

// Une session possède ses images, ses abonnements et un brouillon non persistant.
/**
 * @param {WorkspaceService} workspace
 * @param {ImagesService} images
 * @param {Editor} editor
 * @param {()=>void} notify
 * @param {{ compile:Function, hasView:Function }} markdown
 */
function createPreview(workspace, images, editor, notify, markdown, close = () => {}) {
  let version = 0,
    timer = 0,
    closed = false,
    syncing = false
  const watches = new Map()
  const state = {
    path: '',
    hasView: false,
    source: '',
    live: false,
    dirty: false,
    external: false,
    loading: false,
    error: '',
    items: /** @type {Item[]} */ ([]),
  }
  /** @param {Item[]} items */
  const release = (items) =>
    items.forEach((item) => {
      if (item.image != null) images.Release(item.image)
    })
  /** @param {string} path */
  function watch(path) {
    if (watches.has(path)) return
    const handle = workspace.WatchPath(path)
    const connection = handle.Changed.Connect(() => {
      if (path === state.path && state.dirty) {
        state.external = true
        notify()
        return
      }
      schedule(path === state.path)
    })
    watches.set(path, () => {
      connection.Disconnect()
      handle.Close()
    })
  }
  /** @param {Set<string>} keep */
  function prune(keep) {
    for (const [path, stop] of watches)
      if (!keep.has(path)) {
        stop()
        watches.delete(path)
      }
  }
  /** @param {string} path */
  async function read(path) {
    if (/\.(archimate|xml)$/i.test(path)) {
      const bytes = await workspace.ReadBytesAsync(path)
      if (!bytes) throw Error('Lecture impossible : ' + path)
      return bytes
    }
    const result = await workspace.ReadFileAsync(path)
    if (result.text == null) throw Error(path + ' · ' + (result.error || 'Lecture impossible'))
    return result.text
  }
  /** @param {string} source */
  function setText(source) {
    syncing = true
    try {
      editor.SetText(source)
    } finally {
      syncing = false
    }
  }
  let pendingRead = false
  function schedule(fromDisk = false) {
    if (closed || !state.path) return
    pendingRead ||= fromDisk
    const token = ++version
    clearTimeout(timer)
    timer = setTimeout(() => refresh(token), 160)
  }
  async function refresh(token = ++version) {
    const valid = () => !closed && token === version
    if (!valid()) return
    const deps = new Set([state.path])
    /** @type {Item[]} */
    const items = []
    const load = pendingRead
    pendingRead = false
    try {
      watch(state.path)
      if (load) {
        const source = await read(state.path)
        if (!valid()) return
        state.hasView = markdown.hasView(source)
        state.source = state.hasView ? source : ''
        state.external = state.dirty = false
        if (!state.hasView) {
          close()
          release(state.items)
          state.items = []
          state.live = false
          state.error = ''
          prune(deps)
          return
        }
        setText(source)
      }
      const input = state.dirty ? editor.Text() : state.source
      const doc = await markdown.compile(input, {
        base: state.path,
        engines,
        importer: () => require('./archimate-import.js'),
        resolvePath,
        read: /** @param {string} path */ (path) => {
          if (!valid()) throw Error('Lecture remplacée')
          deps.add(path)
          watch(path)
          return read(path)
        },
      })
      if (!valid()) return
      let pos = doc.length
      /** @param {string} text */
      function prose(text) {
        if (text.trim()) items.push({ source: text })
      }
      for (const part of doc.parts) {
        prose(input.slice(pos, part.start))
        if (part.svg) {
          const image = images.FromSvg(outlineText(part.svg))
          if (image == null) throw Error('SVG refusé : ' + part.title)
          const size = /width="([\d.]+)" height="([\d.]+)"/.exec(part.svg)
          items.push({
            session: markdown.createSession(part, engines[part.type]),
            image,
            title: part.title,
            ratio: size ? Number(size[2]) / Number(size[1]) : 0.6,
          })
        }
        pos = part.stop
      }
      prose(input.slice(pos))
      close()
      release(state.items)
      state.items = items
      state.error = ''
      prune(deps)
    } catch (error) {
      release(items)
      if (valid()) state.error = error instanceof Error ? error.message : String(error)
    } finally {
      if (valid()) {
        state.loading = false
        notify()
      }
    }
  }
  const edits = editor.Changed.Connect((text) => {
    if (closed || syncing || !state.live || (text === state.source && !state.dirty)) return
    if (state.loading || pendingRead) state.external = true
    state.dirty = text !== state.source
    pendingRead = false
    schedule(!state.dirty && state.external)
    notify()
  })
  function reload() {
    clearTimeout(timer)
    state.loading = pendingRead = true
    notify()
    return refresh()
  }
  /** @param {string} path */
  function open(path) {
    if (closed || !path || !/\.md$/i.test(path) || /(^\/|\\|(^|\/)\.\.(\/|$)|:)/.test(path))
      throw Error('Choisir un fichier Markdown du projet')
    prune(new Set())
    close()
    release(state.items)
    Object.assign(state, { path, items: [], source: '', dirty: false, external: false, error: '' })
    return reload()
  }
  function dispose() {
    closed = true
    version++
    clearTimeout(timer)
    edits.Disconnect()
    prune(new Set())
    close()
    release(state.items)
    state.items = []
  }
  return { state, open, reload, dispose }
}
module.exports = { createPreview, resolvePath }
