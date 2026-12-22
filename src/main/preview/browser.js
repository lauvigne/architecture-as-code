import { renderMarkdown } from './markdown'
import { documentLink, endpoint } from './resources'
import { preparePrinting } from './print'

const tree = document.querySelector('#tree')
const viewer = document.querySelector('#viewer')
const article = document.querySelector('#document')
const notice = document.querySelector('#status')
const pathLabel = document.querySelector('#file-path')
const engines = { c4: globalThis.C4, archimate: globalThis.ArchiMate }
const diagrams = new Map()
const expanded = new Set()
const changed = new Map()
const compare = new Intl.Collator('fr', { sensitivity: 'base' }).compare
let index = []
let active = null
let section = ''
let dependencies = new Set()
let worker
let generation = 0
let navigation = 0
let buildRevision = 0
let revision = 0
let treeTimer
let refreshTimer
let treeRequest = 0
let awaitingNavigation = false

preparePrinting(diagrams, article)

function status(message = '') {
  notice.textContent = message
  notice.hidden = !message
}

function showSelection() {
  pathLabel.textContent = active || ''
  document.querySelector('#print-open').disabled = !active
  for (const link of tree.querySelectorAll('a')) {
    if (link.dataset.file === active) {
      link.setAttribute('aria-current', 'page')
      for (let parent = link.parentElement; parent !== tree; parent = parent.parentElement) {
        if (parent.tagName !== 'DETAILS') continue
        parent.open = true
        expanded.add(parent.dataset.path)
      }
    } else link.removeAttribute('aria-current')
  }
}

function showTree() {
  const root = { dirs: new Map(), files: [] }
  for (const { path } of index) {
    const pieces = path.split('/')
    const name = pieces.pop()
    let node = root
    let prefix = ''
    for (const piece of pieces) {
      prefix += (prefix ? '/' : '') + piece
      if (!node.dirs.has(piece)) node.dirs.set(piece, { path: prefix, dirs: new Map(), files: [] })
      node = node.dirs.get(piece)
    }
    node.files.push({ path, name })
  }

  function list(node) {
    const ul = document.createElement('ul')
    for (const [name, dir] of [...node.dirs].sort(([a], [b]) => compare(a, b))) {
      const row = document.createElement('li')
      const details = document.createElement('details')
      details.dataset.path = dir.path
      const summary = document.createElement('summary')
      summary.textContent = name
      details.open = expanded.has(dir.path)
      details.ontoggle = () => {
        if (details.open) expanded.add(dir.path)
        else expanded.delete(dir.path)
      }
      details.append(summary, list(dir))
      row.append(details)
      ul.append(row)
    }
    for (const { path, name } of node.files.sort((a, b) => compare(a.name, b.name))) {
      const row = document.createElement('li')
      const link = document.createElement('a')
      link.href = documentLink(path)
      link.dataset.file = path
      link.textContent = name
      link.onclick = (event) => {
        if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return
        event.preventDefault()
        select(path)
      }
      row.append(link)
      ul.append(row)
    }
    return ul
  }

  tree.replaceChildren(list(root))
  showSelection()
}

function locateSection() {
  if (!section) viewer.scrollTop = 0
  else document.getElementById(section)?.scrollIntoView()
}

function waiting(message = 'Choisissez un document Markdown.') {
  navigation++
  awaitingNavigation = false
  generation++
  worker?.terminate()
  active = null
  section = ''
  dependencies.clear()
  diagrams.clear()
  status()
  const paragraph = document.createElement('p')
  paragraph.textContent = message
  article.replaceChildren(paragraph)
  showSelection()
}

function placeholder(message, error = false) {
  const paragraph = document.createElement('p')
  paragraph.className = 'diagram-state' + (error ? ' error' : '')
  paragraph.textContent = message
  return paragraph
}

function replaceDiagram(record, content) {
  const top = viewer.scrollTop
  record.host.replaceChildren(content)
  viewer.scrollTop = top
}

function render(input, file, refresh) {
  const id = ++generation
  worker?.terminate()
  const top = viewer.scrollTop
  const { fragment, parts } = renderMarkdown(input, file, select, status)
  const previous = new Map(diagrams)
  diagrams.clear()
  const records = new Map()
  let ordinal = 0
  for (const part of parts) {
    const host = fragment.querySelector(`[data-aac-slot="${part.line}"]`)
    if (!host) continue
    host.className = 'diagram'
    let key = JSON.stringify([part.type, part.value?.id || ordinal])
    if (diagrams.has(key)) key = JSON.stringify([part.type, part.value.id, ordinal])
    ordinal++
    const record = { key, host, session: null, part: null }
    const old = refresh && previous.get(key)
    if (old?.session) {
      host.append(...old.host.childNodes)
      record.session = old.session
      record.part = old.part
    } else host.append(placeholder('Génération du diagramme…'))
    records.set(part.line, record)
    diagrams.set(key, record)
  }
  article.replaceChildren(fragment)
  if (refresh) viewer.scrollTop = top
  else locateSection()
  if (!records.size) return

  const computing = new Worker('/preview-worker.js')
  worker = computing
  const used = new Set(dependencies)
  const started = buildRevision
  function fail(message) {
    for (const record of records.values()) {
      record.session = null
      replaceDiagram(record, placeholder(message, true))
    }
    computing.terminate()
  }
  computing.onerror = () => {
    if (generation === id) fail('Impossible de générer les diagrammes.')
  }
  computing.onmessage = ({ data }) => {
    if (generation !== id) return
    if (data.dependency) {
      used.add(data.dependency)
      dependencies.add(data.dependency)
      if ([...changed].some(([file, time]) => time > started && affects(file, data.dependency)))
        scheduleRefresh()
      return
    }
    dependencies = used
    if (data.error) {
      fail(data.error)
      return
    }
    for (const part of data.parts) {
      const record = records.get(part.line)
      if (!record) continue
      record.part = part
      record.session = null
      if (part.error) replaceDiagram(record, placeholder(part.error, true))
      else {
        const panel = document.createElement('div')
        try {
          record.session = globalThis.ArchitectureMarkdown.attach(panel, part, engines[part.type])
          replaceDiagram(record, panel)
        } catch (error) {
          replaceDiagram(record, placeholder(error.message, true))
        }
      }
    }
    computing.terminate()
  }
  computing.postMessage({ input, file })
}

async function select(file, anchor = '', { historyMode = 'push', refresh = false } = {}) {
  if (refresh && (awaitingNavigation || file !== active)) return
  const id = ++navigation
  if (!refresh && file === active) {
    awaitingNavigation = false
    section = anchor
    if (historyMode === 'push' && location.pathname + location.search + location.hash !== documentLink(file, section))
      history.pushState(null, '', documentLink(file, section))
    locateSection()
    return
  }
  awaitingNavigation = !refresh
  buildRevision = revision
  try {
    const response = await fetch(endpoint('document', file))
    if (!response.ok) throw Error(await response.text())
    const body = await response.text()
    if (id !== navigation) return
    if (!refresh) {
      active = file
      section = anchor
      if (historyMode === 'push') history.pushState(null, '', documentLink(file, section))
      if (historyMode === 'replace') history.replaceState(null, '', documentLink(file, section))
    }
    const canonical = decodeURIComponent(response.headers.get('X-Preview-Path') || file)
    dependencies = new Set([file, canonical])
    status()
    showSelection()
    render(body, file, refresh)
  } catch (error) {
    if (id === navigation) status(error.message)
  } finally {
    if (id === navigation) awaitingNavigation = false
  }
}

function affects(file, dependency) {
  return !file || dependency === file || dependency.startsWith(file + '/')
}

function scheduleRefresh() {
  if (!active) return
  generation++
  if (!awaitingNavigation) navigation++
  worker?.terminate()
  clearTimeout(refreshTimer)
  refreshTimer = setTimeout(() => select(active, section, { refresh: true }), 65)
}

async function loadTree(update = false) {
  const request = ++treeRequest
  try {
    const response = await fetch('/api/tree')
    if (!response.ok) throw Error(await response.text())
    const { files } = await response.json()
    if (request !== treeRequest) return
    const original = index.find(({ path }) => path === active)
    index = files
    showTree()
    if (!update || !active || files.some(({ path }) => path === active)) return
    const matches = original?.id ? files.filter(({ id }) => id === original.id) : []
    if (matches.length === 1) {
      const next = matches[0].path
      history.replaceState(null, '', documentLink(next, section))
      active = next
      showSelection()
      await select(next, section, { refresh: true })
      return
    }
    waiting('Le document ouvert a été supprimé ou n’est plus visible. Choisissez un autre document.')
    history.replaceState(null, '', '/')
  } catch (error) {
    if (request === treeRequest) status(error.message)
  }
}

function address() {
  const file = new URLSearchParams(location.search).get('fichier')
  let anchor = location.hash.slice(1)
  try {
    anchor = decodeURIComponent(anchor)
  } catch {
    // Une ancre mal encodée reste une chaîne littérale.
  }
  return { file, anchor }
}

async function start() {
  await loadTree()
  const { file, anchor } = address()
  const initial = file || ['README.md', 'index.md'].find((name) => index.some(({ path }) => path === name))
  if (initial) await select(initial, anchor, { historyMode: 'replace' })

  const events = new EventSource('/api/events')
  events.addEventListener('ready', async ({ data }) => {
    const latest = Number(data)
    if (latest <= revision) return
    revision = latest
    await loadTree(true)
    scheduleRefresh()
  })
  events.onmessage = ({ data }) => {
    const event = JSON.parse(data)
    revision = event.revision
    changed.set(event.file, revision)
    if (changed.size > 2000) changed.delete(changed.keys().next().value)
    if (event.tree) {
      clearTimeout(treeTimer)
      treeTimer = setTimeout(() => loadTree(true), 70)
    }
    if ([...dependencies].some((dependency) => affects(event.file, dependency))) scheduleRefresh()
  }
  events.addEventListener('watch-error', ({ data }) => status(data))
}

window.addEventListener('popstate', () => {
  const { file, anchor } = address()
  if (file) select(file, anchor, { historyMode: 'keep' })
  else waiting()
})

start()
