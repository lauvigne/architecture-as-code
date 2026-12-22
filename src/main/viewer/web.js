import { createSession } from './session'
import { compile, createResolver, hasView, scanPreview } from '../markdown/index'
export { compile, createResolver, hasView, createSession, scanPreview }
const elem = (tag, text, cls) => {
  const n = document.createElement(tag)
  if (text != null) n.textContent = text
  if (cls) n.className = cls
  return n
}
const scriptBase = typeof document === 'undefined' ? '' : document.currentScript?.src
let nextId = 0,
  importer
function loadImporter() {
  if (globalThis.ArchiMateImport) return globalThis.ArchiMateImport
  if (!importer)
    importer = new Promise((resolve, reject) => {
      const s = document.createElement('script')
      s.src = new URL('archimate-import.js', scriptBase).href
      s.onload = () => resolve(globalThis.ArchiMateImport)
      s.onerror = () => {
        importer = null
        reject(Error('Importateur Archi indisponible'))
      }
      document.head.append(s)
    })
  return importer
}
export function attach(container, part, engine) {
  const prefix = 'aac-' + ++nextId + '-'
  const session = createSession(part, engine)
  const card = elem('section', null, 'aac'),
    nav = elem('nav'),
    stage = elem('div', null, 'aac-stage')
  const board = elem('div', null, 'aac-board'),
    aside = elem('aside'),
    alert = elem('div', null, 'aac-alert')
  stage.append(board, aside)
  card.append(nav, stage, alert)
  container.append(card)
  function action(fn) {
    try {
      fn()
      draw()
    } catch (e) {
      alert.textContent = e.message
    }
  }
  function button(title, fn, hint = title) {
    const b = elem('button', title)
    b.title = hint
    b.setAttribute('aria-label', hint)
    b.onclick = () => action(fn)
    return b
  }
  function paint() {
    const svg = new DOMParser().parseFromString(session.markup(), 'image/svg+xml').documentElement
    if (svg.localName !== 'svg') throw Error('SVG illisible')
    for (const node of svg.querySelectorAll('linearGradient[id]')) node.id = prefix + node.id
    for (const node of svg.querySelectorAll('[fill^="url(#"]'))
      node.setAttribute('fill', node.getAttribute('fill').replace('#', '#' + prefix))
    board.replaceChildren(svg)
    for (const g of svg.querySelectorAll('[data-relations] path[fill="none"]')) {
      const hit = g.cloneNode(false)
      hit.setAttribute('stroke', 'transparent')
      hit.setAttribute('stroke-width', '10')
      hit.removeAttribute('stroke-dasharray')
      g.before(hit)
    }
    for (const g of svg.querySelectorAll('[data-node]')) {
      const n = session.scene.nodes.find((n) => n.id === g.dataset.node)
      g.setAttribute('role', 'button')
      g.setAttribute('tabindex', '0')
      g.setAttribute('aria-label', n.title || n.id)
      g.onkeydown = (e) => {
        if (['Enter', ' '].includes(e.key)) {
          e.preventDefault()
          action(() => session.activate(n))
        }
      }
    }
  }
  function draw() {
    const trail = session.trail
    const crumbs = elem('div', null, 'aac-crumbs')
    crumbs.append(elem('small', part.type.toUpperCase()))
    trail.forEach((s, i) =>
      crumbs.append(i === trail.length - 1 ? elem('strong', s) : button(s + ' ›', () => session.back(i))),
    )
    nav.replaceChildren(
      crumbs,
      button('−', () => session.magnify(0.8), 'Réduire'),
      button('+', () => session.magnify(1.25), 'Agrandir'),
      button('Ajuster', session.reset),
      button(document.fullscreenElement === card ? 'Quitter' : 'Plein écran', () => {
        const p = document.fullscreenElement === card ? document.exitFullscreen() : card.requestFullscreen()
        p.catch((e) => (alert.textContent = e.message))
      }),
    )
    paint()
    alert.textContent = (session.scene.issues || []).map((d) => d.id + ' · ' + d.message).join('\n')
    aside.replaceChildren()
    const info = session.info()
    aside.hidden = !info
    if (!info) return
    aside.append(
      button('Fermer', () => session.select(null)),
      elem('h3', info.name),
      elem('small', info.type + ' · ' + info.id),
      elem('p', info.documentation),
    )
    if (info.sources.length > 1)
      for (const id of info.sources) aside.append(button(id, () => session.select(id)))
    for (const p of info.properties) aside.append(elem('p', p.key + ' · ' + p.value))
    for (const [title, items] of [
      ['Entrantes', info.incoming],
      ['Sortantes', info.outgoing],
    ]) {
      if (items.length) aside.append(elem('h4', title))
      for (const x of items)
        aside.append(
          button(
            x.type + ' · ' + x.name + (x.visible ? '' : ' (hors vue)'),
            () => session.select(x.id, true),
            x.type + ' · ' + x.name + ' · ' + x.relation,
          ),
        )
    }
    if (info.views.length) aside.append(elem('h4', 'Autres vues'))
    for (const v of info.views) aside.append(button(v.name, () => session.open(v.id, info.id)))
  }
  function locationOf(e) {
    const m = board.firstChild.getScreenCTM().inverse()
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m),
      b = board.firstChild.viewBox.baseVal
    return [(p.x - b.x) / b.width, (p.y - b.y) / b.height]
  }
  let drag
  board.onpointerdown = (e) => {
    if (e.button !== 0) return
    const edge = e.target.closest('[data-relations], [data-edge]')
    drag = {
      pos: locationOf(e),
      id: e.target.closest('[data-node]')?.dataset.node,
      edge: edge?.dataset.edge,
      relation: edge?.dataset.relations == null ? undefined : JSON.parse(edge.dataset.relations)[0],
    }
    board.setPointerCapture(e.pointerId)
  }
  board.onpointermove = (e) => {
    if (!drag) return
    const next = locationOf(e),
      dx = next[0] - drag.pos[0],
      dy = next[1] - drag.pos[1]
    if (!drag.moved && Math.abs(dx) + Math.abs(dy) < 0.005) return
    drag.moved = true
    drag.pos = next
    session.pan(dx, dy)
    paint()
  }
  board.onpointercancel = () => {
    drag = null
  }
  board.onpointerup = () => {
    const current = drag
    drag = null
    if (!current || current.moved) return
    action(() =>
      current.relation || current.edge
        ? session.select(current.relation ?? session.scene.edges.find((e) => e.id === current.edge)?.relations[0])
        : session.activate(session.scene.nodes.find((n) => n.id === current.id)),
    )
  }
  board.onwheel = (e) => {
    if (!e.ctrlKey && !e.metaKey) return
    e.preventDefault()
    session.magnify(e.deltaY < 0 ? 1.12 : 1 / 1.12, ...locationOf(e))
    paint()
  }
  card.onfullscreenchange = draw
  draw()
  return session
}
function prose(parent, text) {
  for (const line of text.split(/\r?\n/))
    if (line.trim()) {
      const h = /^(#{1,6})\s+/.exec(line)
      parent.append(elem(h ? 'h' + h[1].length : 'p', line.slice(h?.[0].length || 0)))
    }
}
export async function mount(container, input, options = {}) {
  const base = new URL(options.base || document.baseURI, document.baseURI)
  const engines = options.engines || { c4: globalThis.C4, archimate: globalThis.ArchiMate }
  async function read(url) {
    if (new URL(url).origin !== location.origin) throw Error('Origine externe refusée')
    const response = await fetch(url, { redirect: 'error', cache: 'no-store' })
    if (!response.ok) throw Error('Lecture impossible : ' + url)
    return /\.(archimate|xml)$/i.test(url) ? new Uint8Array(await response.arrayBuffer()) : response.text()
  }
  const doc = await compile(input, {
    base,
    engines,
    read: options.read || read,
    importer: options.importer || loadImporter,
  })
  const fragment = document.createDocumentFragment(),
    append = options.prose || prose
  let pos = doc.length
  for (const part of doc.parts) {
    append(fragment, input.slice(pos, part.start))
    if (part.scene) attach(fragment, part, engines[part.type])
    pos = part.stop
  }
  append(fragment, input.slice(pos))
  container.replaceChildren(fragment)
  return doc
}
// Surveiller les octets des dépendances locales sans réinitialiser une vue inchangée.
export async function watch(container, url, options = {}) {
  const base = new URL(url, document.baseURI)
  const cache = new Map()
  let timer,
    stopped = false
  async function refresh() {
    try {
      let changed = false
      const next = new Map()
      async function fetchFile(path) {
        if (new URL(path).origin !== location.origin) throw Error('Origine externe refusée')
        const r = await fetch(path, { cache: 'no-store', redirect: 'error' })
        if (!r.ok) throw Error(path + ' · ' + r.status)
        const bytes = new Uint8Array(await r.arrayBuffer()),
          old = cache.get(path)
        if (!old || old.length !== bytes.length || bytes.some((v, i) => old[i] !== v)) changed = true
        next.set(path, bytes)
        return bytes
      }
      const source = await fetchFile(base.href)
      if (!changed) for (const path of cache.keys()) if (path !== base.href) await fetchFile(path)
      if (changed && !stopped) {
        const used = new Set([base.href]),
          temp = elem('div')
        const doc = await mount(temp, new TextDecoder().decode(source), {
          ...options,
          base,
          read: async (path) => {
            used.add(path)
            const bytes = next.get(path) || (await fetchFile(path))
            return /\.(archimate|xml)$/i.test(path) ? bytes : new TextDecoder().decode(bytes)
          },
        })
        if (!stopped) {
          container.replaceChildren(...temp.childNodes)
          cache.clear()
          for (const path of used) cache.set(path, next.get(path))
          options.onLoad?.(doc)
        }
      }
      if (!stopped) options.onError?.(null)
    } catch (e) {
      if (!stopped) {
        if (options.onError) options.onError(e)
        else {
          stopped = true
          throw e
        }
      }
    } finally {
      if (!stopped) timer = setTimeout(refresh, options.interval || 3000)
    }
  }
  await refresh()
  return () => {
    stopped = true
    clearTimeout(timer)
  }
}
