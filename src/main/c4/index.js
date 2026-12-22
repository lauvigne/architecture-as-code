import {
  layout as computeLayout,
  isotonic,
  unique,
  groupBy,
  esc,
  pathData,
  wrap,
  xy,
  header,
  cx,
} from '../core/layout'
import defaults from '../resources/c4/c4.json'
function layout(graph, spec = {}) {
  return computeLayout(graph, { ...spec, measure })
}
function measure(n, spec) {
  const type = n.type || 'container'
  const style = { ...defaults.types[type], ...spec.types?.[type], ...n.style }
  const title = String(n.label || n.id)
  const lines = wrap(title, 174),
    detail = wrap(n.technology || style.label || n.type || '', 180)
  return {
    ...n,
    title,
    lines,
    detail,
    style,
    w: 208,
    h: Math.max(92, 50 + lines.length * 19 + detail.length * 15),
  }
}
function assert(ok, message) {
  if (!ok) throw new Error(message)
}
function index(model, issue = (_id, message) => { throw Error(message) }) {
  if (!Array.isArray(model?.nodes) || !Array.isArray(model.edges ?? [])) {
    issue('model', 'Modèle nodes/edges invalide')
    return
  }
  const nodes = new Map(),
    ids = new Set()
  for (const n of model.nodes) {
    if (typeof n?.id !== 'string' || !n.id.trim() || nodes.has(n.id)) {
      issue(n?.id || 'model', 'Concept invalide ou dupliqué : ' + n?.id)
      continue
    }
    nodes.set(n.id, n)
  }
  const ancestors = new Map()
  for (const n of nodes.values()) {
    const path = []
    for (let p = n.parent; p != null; p = nodes.get(p).parent) {
      if (!nodes.has(p)) {
        issue(n.id, 'Parent absent : ' + p + ' (' + n.id + ')')
        break
      }
      if (path.includes(p)) {
        issue(n.id, 'Cycle de parenté : ' + p)
        break
      }
      path.push(p)
    }
    ancestors.set(n.id, path)
  }
  const edges = (model.edges || []).map((e, i) => {
    const id = e?.id ?? 'edge-' + (i + 1)
    if (!id || ids.has(id)) issue(id || 'model', 'Relation dupliquée : ' + id)
    ids.add(id)
    for (const k of [e?.from, e?.to])
      if (!nodes.has(k)) issue(id, 'Référence absente : ' + k + ' (' + id + ')')
    return { ...e, id }
  })
  return { nodes, edges, ancestors }
}

function computeView(model, view = {}) {
  if (typeof view === 'string') {
    assert(Object.hasOwn(model.views || {}, view), 'Vue absente : ' + view)
    view = model.views[view]
  }
  return selectView(index(model), view)
}
function selectView({ nodes, edges, ancestors }, view) {
  assert(view && typeof view === 'object' && !Array.isArray(view), 'Vue invalide')
  const { include = ['*'], exclude = [], hierarchy = 'full', direction = 'TB', routing = 'spline' } = view
  assert(['full', 'parent', 'flat'].includes(hierarchy), 'Hiérarchie inconnue : ' + hierarchy)
  assert(
    ['TB', 'LR'].includes(direction) && ['ortho', 'spline'].includes(routing),
    'Direction ou routage invalide',
  )
  const all = [...nodes.keys()]
  function select(s) {
    assert(typeof s === 'string', 'Sélecteur invalide')
    if (s === '*') return all.filter((id) => !ancestors.get(id).length)
    if (s.startsWith('type:')) return all.filter((id) => nodes.get(id).type === s.slice(5))
    if (s.startsWith('tag:')) return all.filter((id) => nodes.get(id).tags?.includes(s.slice(4)))
    const incoming = s.startsWith('->'),
      outgoing = s.endsWith('->')
    const base = s.replace(/^->|->$/g, '').trim()
    const id = base.replace(/\.\*\*?$/, '')
    assert(nodes.has(id), 'Sélecteur inconnu : ' + s)
    if (incoming || outgoing)
      return [
        id,
        ...edges.flatMap((e) =>
          incoming && e.to === id ? [e.from] : outgoing && e.from === id ? [e.to] : [],
        ),
      ]
    if (base.endsWith('.**')) return all.filter((x) => ancestors.get(x).includes(id))
    if (base.endsWith('.*')) return all.filter((x) => nodes.get(x).parent === id)
    return [id]
  }
  assert(Array.isArray(include) && Array.isArray(exclude), 'include et exclude doivent être des listes')
  const denied = new Set(exclude.flatMap(select))
  const chosen = new Set(include.flatMap(select).filter((id) => !denied.has(id)))
  const visible = new Set(chosen),
    expanded = new Set()
  for (const id of chosen) {
    const path = ancestors.get(id)
    path.forEach((p) => expanded.add(p))
    for (const p of path.slice(0, hierarchy === 'full' ? Infinity : hierarchy === 'parent' ? 1 : 0))
      if (!denied.has(p)) visible.add(p)
  }
  // Un cadre ajouté automatiquement ne représente jamais ses descendants cachés.
  function endpoint(id) {
    if (chosen.has(id)) return id
    if (denied.has(id)) return
    return ancestors.get(id).find((p) => chosen.has(p) && !expanded.has(p))
  }
  const projected = []
  for (const e of edges) {
    const from = endpoint(e.from),
      to = endpoint(e.to)
    if (!from || !to || (from === to && (from !== e.from || to !== e.to))) continue
    if (view.excludeEdges?.includes(e.id)) continue
    projected.push({ ...e, from, to })
  }
  const groups = groupBy(projected, (e) =>
    JSON.stringify([e.from, e.to, view.expand === true || view.expand?.includes?.(e.id) ? e.id : null]),
  )
  const links = []
  for (const list of groups.values()) {
    const { from, to, id } = list[0],
      key = from + '->' + to
    const labels = unique(list.map((e) => e.label || ''))
    const label =
      (list.length === 1 ? view.labels?.[id] : undefined) ??
      view.labels?.[key] ??
      (labels.length === 1 ? labels[0] : list.length + ' relations')
    if (!view.excludeEdges?.includes(key)) links.push({ from, to, label, relations: list.map((e) => e.id) })
  }
  return {
    direction,
    routing,
    title: view.title || '',
    edges: links,
    nodes: all
      .filter((id) => visible.has(id))
      .map((id) => ({ ...nodes.get(id), parent: ancestors.get(id).find((p) => visible.has(p)) })),
  }
}

function validate(model, specification = {}) {
  const issues = []
  const graph = index(model, (id, message) => issues.push({ id, severity: 'error', message }))
  if (!graph) return issues
  const valid = issues.length === 0
  for (const { id, type } of graph.nodes.values())
    if (type && !Object.hasOwn(defaults.types, type) && !Object.hasOwn(specification.types ?? {}, type))
      issues.push({ id, severity: 'warning', message: 'Type inconnu : ' + type })
  if (valid)
    for (const [id, view] of Object.entries(model.views || {})) {
      try {
        selectView(graph, view)
      } catch (error) {
        issues.push({ id, severity: 'error', message: error.message })
      }
    }
  return issues
}

function rect(x, y, w, h, r, fill, attr = '') {
  return (
    '<rect x="' +
    x +
    '" y="' +
    y +
    '" width="' +
    w +
    '" height="' +
    h +
    '" rx="' +
    r +
    '" fill="' +
    fill +
    '" ' +
    attr +
    '/>'
  )
}
function text(x, y, value, size, color, weight = 400, anchor = 'middle') {
  return (
    '<text x="' +
    x +
    '" y="' +
    y +
    '" text-anchor="' +
    anchor +
    '" font-size="' +
    size +
    '" fill="' +
    color +
    '" font-weight="' +
    weight +
    '">' +
    esc(value) +
    '</text>'
  )
}
const glyphs = {
  person: '<circle cx="0" cy="-6" r="5"/><path d="M-10 10Q-10 -1 0 -1T10 10Z"/>',
  mobile: '<rect x="-7" y="-12" width="14" height="24" rx="3"/><path d="M-2 8H2"/>',
  component: '<path d="M-7 -10H10V10H-7ZM-11 -7H-3V-3H-11ZM-11 3H-3V7H-11Z"/>',
  browser: '<rect x="-12" y="-9" width="24" height="18" rx="2"/><path d="M-12 -3H12M-9 -6H-7M-5 -6H-3"/>',
  storage:
    '<ellipse cy="-7" rx="10" ry="4"/><path d="M-10 -7V7C-10 13 10 13 10 7V-7M-10 0C-10 6 10 6 10 0"/>',
  box: '<path d="M0 -11L11 -5V6L0 12L-11 6V-5ZM-11 -5L0 1L11 -5M0 1V12"/>',
}
function draw(n) {
  const { w, h, style } = n
  const color = /^#[0-9a-f]{6}$/i.test(style.color) ? style.color : '#2857a1'
  let s =
    '<g data-node="' +
    esc(n.id) +
    '" transform="translate(' +
    xy(n) +
    ')"><title>' +
    esc(n.description || n.title) +
    '</title>'
  if (n.group) {
    s += rect(
      0,
      0,
      w,
      h,
      12,
      color,
      'fill-opacity="' +
        (style.opacity == null ? 0.12 : Math.max(0, Math.min(1, Number(style.opacity) || 0))) +
        '" stroke="' +
        color +
        '" stroke-opacity=".4"',
    )
    s += rect(0, 0, w, header, 10, color) + rect(0, 20, w, 16, 0, color)
    s += text(16, 23, n.title, 15, 'white', 700, 'start')
  } else {
    s += rect(0, 0, w, h, 12, color)
    s +=
      '<g transform="translate(' +
      w / 2 +
      ' 20)" fill="none" stroke="white" stroke-width="1.7" stroke-linejoin="round">' +
      (Object.hasOwn(glyphs, style.shape) ? glyphs[style.shape] : glyphs.box) +
      '</g>'
    n.lines.forEach((v, i) => (s += text(w / 2, 53 + i * 19, v, 15, 'white', 700)))
    n.detail.forEach((v, i) => (s += text(w / 2, 54 + n.lines.length * 19 + i * 15, v, 12, '#eff6ff')))
  }
  return s + '</g>'
}
function toSVG(g) {
  let svg =
    '<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' +
    esc(g.title || 'Diagramme C4') +
    '" width="' +
    g.w +
    '" height="' +
    g.h +
    '" viewBox="' +
    [g.x, g.y, g.w, g.h].join(' ') +
    '" font-family="Arial, sans-serif">'
  svg += rect(g.x, g.y, g.w, g.h, 0, '#fff')
  const map = new Map(g.nodes.map((n) => [n.id, n]))
  const depth = (n) => (n.parent == null ? 0 : 1 + depth(map.get(n.parent)))
  for (const n of [...g.nodes].sort((a, b) => depth(a) - depth(b))) svg += draw(n)
  for (const e of g.edges) {
    const p = e.points.at(-1),
      q = e.points.at(-2),
      angle = (Math.atan2(p.y - q.y, p.x - q.x) * 180) / Math.PI
    svg +=
      '<g data-from="' +
      esc(e.from) +
      '" data-to="' +
      esc(e.to) +
      '" data-relations="' +
      esc(JSON.stringify(e.relations)) +
      '">' +
      '<path fill="none" stroke="#354860" stroke-width="1.8" stroke-linejoin="round" d="' +
      pathData(e.points, g.routing === 'spline') +
      '"/>' +
      '<path fill="#354860" transform="translate(' +
      xy(p) +
      ') rotate(' +
      angle +
      ')" d="M0 0L-10 -4.5L-8 0L-10 4.5Z"/></g>'
  }
  for (const { caption: c } of g.edges)
    if (c) {
      svg += rect(c.x, c.y, c.w, c.h, 5, 'white', 'stroke="#dbe4ef"')
      c.lines.forEach((v, i) => (svg += text(cx(c), c.y + 15 + i * 15, v, 12, '#22354d', 500)))
    }
  return svg + '</svg>'
}
function render(model, view, spec) {
  return toSVG(layout(computeView(model, view), spec))
}
export { render, computeView, validate, layout, toSVG, isotonic }
