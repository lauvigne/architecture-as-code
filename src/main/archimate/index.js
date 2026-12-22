import { normalize, isDiagram, findView, select, catalog, validate } from './model'
import { NodeFigure } from '../resources/archimate/canvas/figures/NodeFigure'
import { styleFor, plainStyleFor, appearanceDash } from '../resources/archimate/canvas/edges'
import { connectionPolyline, pointAlong } from '../resources/archimate/canvas/geometry'
import { evaluateLabelExpression } from '../resources/archimate/model/label-expression'
import { layout, route, esc, pathData, wrap, width, caption, segments } from '../core/layout'
import { label, serialize } from './svg-tree'
export { catalog, validate, normalize }
const values = Object.values
const color = (s, def) => (/^#[0-9a-f]{3,8}$/i.test(s) ? s : def)
function resolveTitle(model, n, fallback) {
  return n.labelExpression ? evaluateLabelExpression(model, n.id, n.labelExpression).text : fallback
}
function fixedNodes(nodes) {
  const lookup = new Map(nodes.map((n) => [n.id, n]))
  return nodes.map((n) => {
    const { x = 0, y = 0, width = 120, height = 55 } = n.bounds || {}
    let dx = 0,
      dy = 0
    for (let p = lookup.get(n.parent); p; p = lookup.get(p.parent)) {
      dx += p.bounds?.x || 0
      dy += p.bounds?.y || 0
    }
    return { ...n, x: x + dx, y: y + dy, w: width, h: height }
  })
}
function measure(n) {
  const isDot = n.elementType === 'Junction'
  const w = isDot ? 18 : Math.max(n.bounds?.width || 0, 162)
  const lines = n.title
    .split(/\r\n?|\n/)
    .reduce((total, line) => total + Math.max(1, wrap(line, w - 24).length), 0)
  const h = isDot ? 18 : Math.max(n.bounds?.height || 0, 68, lines * 17 + 26)
  return { ...n, w, h }
}
function diagram(model, request = {}) {
  let view = typeof request === 'string' ? { view: request } : request
  let saved = view.view ? findView(model, view.view) : null
  const seen = new Set(),
    requested = saved
  while (saved && !isDiagram(model, saved)) {
    if (seen.has(saved.id)) throw Error('Référence circulaire de vue : ' + saved.id)
    seen.add(saved.id)
    view = { ...saved, ...view, view: saved.view }
    saved = view.view ? findView(model, view.view) : null
  }
  if (view.layout != null && !['native', 'auto'].includes(view.layout)) throw Error('Placement invalide')
  if (view.showNestedRelationships != null && typeof view.showNestedRelationships !== 'boolean')
    throw Error('showNestedRelationships attend un booléen')
  const fixed = !!saved && view.layout !== 'auto'
  const direction = view.direction || 'TB',
    routing = fixed ? 'native' : view.routing || 'ortho'
  const selection = saved
    ? {
        nodes: values(model.nodes)
          .filter((n) => n.viewId === saved.id)
          .map((n) => ({ ...n, parent: n.parentId === saved.id ? undefined : n.parentId })),
        edges: values(model.connections)
          .filter((e) => e.viewId === saved.id)
          .map((e) => ({
            ...e,
            from: e.sourceId,
            to: e.targetId,
            relations: e.relationshipId ? [e.relationshipId] : [],
          })),
        issues: [],
      }
    : select(model, view)
  const issues = [...model.issues, ...selection.issues]
  if (!['TB', 'LR'].includes(direction) || !['ortho', 'spline', 'native'].includes(routing))
    throw Error('Direction ou routage invalide')
  const nodes = selection.nodes.map((n) => {
    const element = model.elements[n.elementId],
      ref = model.views[n.refViewId]
    const title = resolveTitle(
      model,
      n,
      element?.name || ref?.name || n.name || n.content || n.elementId || '',
    )
    return { ...n, title, elementType: element?.type }
  })
  const byId = new Map(nodes.map((n) => [n.id, n]))
  for (const n of nodes) {
    const chain = new Set([n.id])
    for (let p = n.parent; p; p = byId.get(p)?.parent) {
      if (chain.has(p) || !byId.has(p)) {
        issues.push({ severity: 'error', id: n.id, message: 'Hiérarchie invalide' })
        delete n.parent
        break
      }
      chain.add(p)
    }
    if (n.parent) byId.get(n.parent).group = true
  }
  const targeted = new Set(selection.edges.flatMap((e) => [e.from, e.to]))
  const visibleEdges = view.showNestedRelationships
    ? selection.edges
    : selection.edges.filter((e) => {
        const type = model.relationships[e.relationshipId]?.type
        const nested = byId.get(e.to)?.parent === e.from
        return (
          !nested ||
          targeted.has(e.id) ||
          (type !== 'AggregationRelationship' && type !== 'CompositionRelationship')
        )
      })
  const edges = visibleEdges.map((e) => {
    const r = model.relationships[e.relationshipId]
    const title = resolveTitle(model, e, e.label ?? (r?.name || e.name || ''))
    return { ...e, label: e.nameVisible === false ? '' : [title, r?.strength].filter(Boolean).join(' ') }
  })
  const base = edges.filter((e) => byId.has(e.from) && byId.has(e.to))
  const placed = fixed
    ? { nodes: fixedNodes(nodes), edges: [] }
    : layout({ nodes, edges: base, direction, routing }, { measure })
  const map = new Map(placed.nodes.map((n) => [n.id, n]))
  const routes = new Map(placed.edges.map((e) => [e.id, e]))
  // Les connexions secondaires sont projetées sur le milieu du tracé déjà calculé.
  function anchor(id) {
    const n = map.get(id)
    if (n) return { x: n.x, y: n.y, width: n.w, height: n.h }
    const link = routes.get(id)
    if (link) return { ...pointAlong(link.points, 0.5).point, width: 0, height: 0 }
  }
  for (let changed = true; changed;) {
    changed = false
    for (const e of edges)
      if (!routes.has(e.id)) {
        const a = anchor(e.from),
          b = anchor(e.to)
        if (!a || !b) continue
        let points
        if (!fixed || (saved.connectionRouterType === 2 && !e.bendpoints?.length)) {
          const endpoint = (id, rect) => map.get(id) || { id, ...rect, w: 0, h: 0 }
          const boxes = placed.nodes.map((n) => ({
            id: n.id,
            x: n.x - 6,
            y: n.y - 6,
            w: n.w + 12,
            h: n.group ? 36 : n.h + 12,
          }))
          points = route(
            endpoint(e.from, a),
            endpoint(e.to, b),
            boxes,
            [...routes.values()].flatMap((r) => segments(r.points)),
            direction === 'LR',
            [0, 0],
          )
          if (!points) issues.push({ severity: 'warning', id: e.id, message: 'Tracé de secours' })
        }
        points ??= connectionPolyline(a, b, fixed ? e.bendpoints || [] : [])
        if (
          !fixed &&
          routing === 'ortho' &&
          points.length === 2 &&
          points[0].x !== points[1].x &&
          points[0].y !== points[1].y
        )
          points.splice(1, 0, { x: points[0].x, y: points[1].y })
        routes.set(e.id, { ...e, points })
        changed = true
      }
  }
  const blocks = placed.nodes.map((n) => (n.group ? { ...n, h: 24 } : n))
  const tracks = [...routes.values()].flatMap((e) => segments(e.points))
  for (const e of edges) {
    const link = routes.get(e.id)
    if (!link) {
      issues.push({ id: e.id, severity: 'error', message: 'Connexion non résolue' })
      continue
    }
    if (fixed && link.label) {
      const { point: p } = pointAlong(
        link.points,
        link.textPosition === 0 ? 0.15 : link.textPosition === 2 ? 0.85 : 0.5,
      )
      const lines = String(link.label).split(/\r?\n/),
        size = Math.max(6, Math.round(((link.fontStyle?.sizePt || 9) * 4) / 3))
      const w = (Math.max(...lines.map(width)) * size) / 15 + 12,
        h = lines.length * size * 1.25 + 6
      link.caption = { x: p.x - w / 2, y: p.y - h / 2, w, h, size, lines }
    } else if (!link.caption) link.caption = caption(link, blocks, tracks)
  }
  const bounds = placed.nodes.concat(tracks, [...routes.values()].map((e) => e.caption).filter(Boolean))
  const min = (k) => (bounds.length ? Math.min(...bounds.map((b) => b[k])) - 22 : 0)
  const x = min('x'),
    y = min('y')
  const w = Math.max(x + 40, ...bounds.map((b) => b.x + b.w)) - x + 22,
    h = Math.max(y + 40, ...bounds.map((b) => b.y + b.h)) - y + 22
  const depth = (n) => {
    let count = 0
    while (n.parent) {
      n = map.get(n.parent)
      count++
    }
    return count
  }
  return {
    model,
    issues,
    title: view.title || requested?.name || saved?.name || model.info.name || 'ArchiMate',
    viewId: requested?.id,
    nodes: placed.nodes.sort((a, b) => depth(a) - depth(b)),
    edges: [...routes.values()],
    x,
    y,
    w,
    h,
    routing,
  }
}
export function viewsFor(model, id) {
  const result = []
  for (const v of values(model.views)) {
    let diagram = v
    const seen = new Set()
    try {
      while (!isDiagram(model, diagram) && diagram.view) {
        if (seen.has(diagram.id)) throw Error('Cycle')
        seen.add(diagram.id)
        diagram = findView(model, diagram.view)
      }
      const matches = isDiagram(model, diagram)
        ? values(model.nodes).some((n) => n.elementId === id && n.viewId === diagram.id) ||
          values(model.connections).some((e) => e.relationshipId === id && e.viewId === diagram.id)
        : contains(select(model, diagram), id)
      if (matches) result.push({ id: v.id, name: v.name || v.title || v.id })
    } catch {
      /* Une vue invalide ne doit pas bloquer les autres. */
    }
  }
  return result
}
function contains(selection, id) {
  return (
    selection.nodes.some((n) => n.elementId === id) || selection.edges.some((e) => e.relations.includes(id))
  )
}
export function computeView(input, view) {
  return diagram(normalize(input), view)
}
export function toSVG(g) {
  const m = g.model
  let svg =
    '<svg xmlns="http://www.w3.org/2000/svg" width="' +
    g.w +
    '" height="' +
    g.h +
    '" viewBox="' +
    [g.x, g.y, g.w, g.h].join(' ') +
    '" aria-label="' +
    esc(g.title) +
    '" font-family="Arial,sans-serif">'
  svg += '<rect x="' + g.x + '" y="' + g.y + '" width="' + g.w + '" height="' + g.h + '" fill="white"/>'
  for (const n of g.nodes) {
    const element = m.elements[n.elementId]
    const img = n.imagePath || m.profiles[element?.profileIds?.[0]]?.imagePath
    const node = { ...n, textPosition: n.textPosition ?? (n.group && g.routing !== 'native' ? 0 : undefined) }
    if (n.group && g.routing !== 'native') {
      node.borderType = 1
      node.alpha ??= 90
    }
    const figure =
      element && !Object.hasOwn(catalog.elements, element.type) ? { ...element, type: 'Grouping' } : element
    const tree = NodeFigure({
      node,
      element: figure,
      refView: m.views[n.refViewId],
      displayLabel: n.title,
      width: n.w,
      height: n.h,
      model: m,
      legendPreferences: { labels: {}, userColors: {} },
      imageUrl: m.assets[img]?.url,
    })
    svg +=
      '<g data-node="' +
      esc(n.id) +
      '" transform="translate(' +
      Number(n.x) +
      ' ' +
      Number(n.y) +
      ')"><title>' +
      esc(n.title) +
      '</title>' +
      serialize(tree) +
      '</g>'
  }
  for (const e of g.edges) {
    const rel = m.relationships[e.relationshipId],
      style = rel ? styleFor(rel) : plainStyleFor(e.connectionType || 0)
    const dash = appearanceDash(e.lineStyle, style.dash),
      stroke = color(e.lineColor, '#39495a')
    svg +=
      '<g data-edge="' +
      esc(e.id) +
      '" data-relations="' +
      esc(JSON.stringify(e.relations)) +
      '"><path fill="none" stroke="' +
      stroke +
      '" stroke-width="' +
      (Number(e.lineWidth) || 1.4) +
      '" ' +
      (dash ? 'stroke-dasharray="' + dash + '" ' : '') +
      'd="' +
      pathData(e.points, g.routing === 'spline') +
      '"/>' +
      serialize(style.decorations?.(e.points, stroke)) +
      '</g>'
  }
  for (const e of g.edges)
    if (e.caption) {
      const c = e.caption,
        size = c.size || 12
      svg +=
        '<g data-edge="' +
        esc(e.id) +
        '" font-family="' +
        esc(e.fontStyle?.family || 'Arial') +
        '" font-style="' +
        (e.fontStyle?.italic ? 'italic' : 'normal') +
        '" opacity="' +
        (e.fontAlpha ?? 255) / 255 +
        '"><rect x="' +
        c.x +
        '" y="' +
        c.y +
        '" width="' +
        c.w +
        '" height="' +
        c.h +
        '" fill="white" rx="4" opacity=".92"/>'
      c.lines.forEach(
        (s, i) =>
          (svg += label(
            c.x + c.w / 2,
            c.y + 3 + size + i * size * 1.25,
            s,
            size,
            color(e.fontColor, '#263649'),
            e.fontStyle?.bold ? 700 : 400,
          )),
      )
      svg += '</g>'
    }
  return svg + '</svg>'
}
export function render(input, view) {
  return toSVG(computeView(input, view))
}
