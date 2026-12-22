import { pathData } from '../core/layout'

// Une session par bloc. Toutes les coordonnées sont en unités du viewBox.
export function createSession(part, engine) {
  const arch = part.type === 'archimate'
  const history = []
  let scene = part.scene,
    svg = part.svg,
    focus = null,
    box = frame(scene)
  function frame(s) {
    return { x: s.x, y: s.y, w: s.w, h: s.h }
  }
  function magnify(ratio, x = 0.5, y = 0.5) {
    const w = Math.min(scene.w * 3, Math.max(scene.w / 20, box.w / ratio)),
      h = (w * scene.h) / scene.w
    box = { x: box.x + (box.w - w) * x, y: box.y + (box.h - h) * y, w, h }
  }
  function pan(dx, dy) {
    box.x -= dx * box.w
    box.y -= dy * box.h
  }
  function info() {
    if (!focus) return
    const id = focus,
      model = scene.model || part.model
    const nodes = arch ? Object.values(model.elements) : model.nodes
    const edges = arch
      ? Object.values(model.relationships)
      : (model.edges || []).map((e, i) => ({ ...e, id: e.id ?? 'edge-' + (i + 1) }))
    const findConcept = (key) => nodes.find((n) => n.id === key) || edges.find((e) => e.id === key)
    const concept = findConcept(id)
    if (!concept) return
    const name = (key) => {
      const target = findConcept(key)
      return target?.name || target?.label || key
    }
    const incoming = [],
      outgoing = []
    const visible = new Set(scene.edges.flatMap((e) => e.relations))
    for (const e of edges) {
      const a = e.sourceId ?? e.from,
        b = e.targetId ?? e.to
      const item = (k) => ({
        relation: e.id,
        id: k,
        name: name(k),
        visible: visible.has(e.id),
        type: e.type?.replace(/Relationship$/, '') || e.label || 'Lien',
      })
      if (b === id) incoming.push(item(a))
      if (a === id) outgoing.push(item(b))
    }
    const views = arch
      ? engine.viewsFor(model, id).filter((v) => v.id !== scene.viewId)
      : Object.entries(model.views || {})
          .flatMap(([viewId, view]) => {
            if (viewId === scene.viewId) return []
            try {
              return engine.computeView(model, view).nodes.some((n) => n.id === id)
                ? [{ id: viewId, name: view.title || viewId }]
                : []
            } catch {
              // Une vue invalide ne doit pas bloquer les autres.
              return []
            }
          })
    const p = concept.properties || {}
    const properties = Array.isArray(p) ? [...p] : Object.entries(p).map(([key, value]) => ({ key, value }))
    if (edges.includes(concept)) {
      const source = concept.sourceId ?? concept.from,
        target = concept.targetId ?? concept.to
      properties.unshift({ key: 'Source', value: name(source) }, { key: 'Cible', value: name(target) })
      if (concept.type === 'AccessRelationship')
        properties.push({
          key: 'Accès',
          value: ['Écriture', 'Lecture', 'Non spécifié', 'Lecture et écriture'][concept.accessType ?? 0],
        })
      if (concept.type === 'InfluenceRelationship' && concept.strength)
        properties.push({ key: 'Force', value: concept.strength })
      if (concept.type === 'AssociationRelationship')
        properties.push({ key: 'Orientée', value: concept.directed ? 'Oui' : 'Non' })
    }
    const rel = scene.edges.find((e) => e.relations.includes(id))
    return {
      id,
      sources: rel?.relations || [],
      name: name(id),
      type: concept.type || '',
      documentation: concept.documentation || concept.description || '',
      properties,
      views,
      incoming,
      outgoing,
    }
  }
  function select(id, center = false) {
    focus = id
    const n = scene.nodes.find((n) => (n.elementId || n.id) === id)
    if (center && n) {
      box = frame(scene)
      magnify(Math.max(1, Math.min(3, scene.w / (n.w * 3))))
      box.x = n.x + (n.w - box.w) / 2
      box.y = n.y + (n.h - box.h) / 2
    }
  }
  function open(id, concept = null) {
    const g = engine.computeView(part.model, id)
    const next = arch ? g : engine.layout(g, part.spec)
    next.viewId = id
    const markup = engine.toSVG(next)
    history.push({ scene, svg, box, focus })
    scene = next
    svg = markup
    box = frame(scene)
    select(concept, !!concept)
  }
  function back(index = history.length - 1) {
    if (index < 0 || !history[index]) return
    ;({ scene, svg, box, focus } = history[index])
    history.length = index
  }
  function activate(n) {
    if (n?.refViewId) return open(n.refViewId)
    select(n?.elementId || n?.id || null)
  }
  function hit(nx, ny) {
    const x = box.x + nx * box.w,
      y = box.y + ny * box.h
    const n = [...scene.nodes].reverse().find((n) => x >= n.x && x <= n.x + n.w && y >= n.y && y <= n.y + n.h)
    if (n && !n.group) {
      activate(n)
      return
    }

    const tolerance = Math.max(3, box.w * 0.004)
    for (const e of scene.edges) {
      if (!e.relations.length) continue
      for (let i = 1; i < e.points.length; i++) {
        const a = e.points[i - 1],
          b = e.points[i],
          dx = b.x - a.x,
          dy = b.y - a.y
        const projection = ((x - a.x) * dx + (y - a.y) * dy) / (dx * dx + dy * dy || 1)
        const t = Math.max(0, Math.min(1, projection))
        if (Math.hypot(x - a.x - t * dx, y - a.y - t * dy) <= tolerance) return select(e.relations[0])
      }
    }
    activate(n)
  }
  function markup() {
    let s = svg.replace(/viewBox="[^"]+"/, 'viewBox="' + [box.x, box.y, box.w, box.h].join(' ') + '"')
    if (focus) {
      for (const edge of scene.edges)
        if (edge.relations.includes(focus)) {
          const d = pathData(edge.points, scene.routing === 'spline')
          s = s.replace('</svg>', `<path pointer-events="none" fill="none" stroke="#1463dc" stroke-width="3" d="${d}"/></svg>`)
        }
      for (const n of scene.nodes)
        if ((n.elementId || n.id) === focus)
          s = s.replace(
            '</svg>',
            '<rect pointer-events="none" fill="none" stroke="#1463dc" stroke-width="3" rx="6" x="' +
              (n.x - 3) +
              '" y="' +
              (n.y - 3) +
              '" width="' +
              (n.w + 6) +
              '" height="' +
              (n.h + 6) +
              '"/></svg>',
          )
    }
    return s
  }
  return {
    info,
    open,
    back,
    hit,
    select,
    activate,
    pan,
    magnify,
    markup,
    printMarkup: () => svg,
    reset() {
      box = frame(scene)
    },
    get scene() {
      return scene
    },
    get focus() {
      return focus
    },
    get trail() {
      return [...history.map((h) => h.scene.title), scene.title || part.title]
    },
  }
}
