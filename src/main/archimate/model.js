import { ELEMENT_TYPE_MAP, RELATIONSHIP_TYPE_NAMES } from '../resources/archimate/model/metamodel'
import {
  VIEWPOINTS,
  isAllowedElementInViewpoint as allowed,
} from '../resources/archimate/model/data/viewpoints'
import { enumerateRelationshipCandidates } from '../resources/archimate/model/rules'
import { evaluateLabelExpression } from '../resources/archimate/model/label-expression'
import { groupBy } from '../core/layout'

export const catalog = {
  elements: ELEMENT_TYPE_MAP,
  relationships: RELATIONSHIP_TYPE_NAMES,
  viewpoints: VIEWPOINTS,
}
const values = Object.values
const props = (p) => (Array.isArray(p) ? p : Object.entries(p || {}).map(([key, value]) => ({ key, value })))
const rows = (list) =>
  Array.isArray(list) ? list : Object.entries(list || {}).map(([id, v]) => ({ id, ...v }))
function error(state, id, message, severity = 'error') {
  state.issues.push({ severity, id, message })
}
export function normalize(input) {
  if (!input || typeof input !== 'object') throw Error('Invalid model')
  const state = {
    info: input.info || { name: input.name || '', id: 'model' },
    folders: input.folders || {},
    assets: input.assets || {},
    profiles: input.profiles || {},
    issues: [...(input.issues || [])],
  }
  const ids = new Map()
  function table(key, list, defaults = {}) {
    const out = (state[key] = Object.create(null))
    if (list != null && typeof list !== 'object') {
      error(state, key, 'Expected an array or object')
      return out
    }
    for (const entry of rows(list)) {
      const id = entry?.id
      if (typeof id !== 'string' || !id) {
        error(state, key, 'Expected a non-empty string identifier')
        continue
      }
      if (ids.has(id)) {
        error(state, id, 'Duplicate identifier in ' + key + ' (first declared in ' + ids.get(id) + ')')
        continue
      }
      ids.set(id, key)
      out[id] = {
        name: entry.label || '',
        documentation: '',
        profileIds: [],
        ...defaults,
        ...entry,
        properties: props(entry.properties),
      }
    }
    return out
  }
  if (!input.elements && !input.nodes) error(state, 'model', 'Missing elements collection')
  const elements = table('elements', input.elements ?? input.nodes, { kind: 'element' })
  const rels = table('relationships', input.relationships ?? input.edges, { kind: 'relationship' })
  const views = table('views', input.views, { kind: 'view' })
  const nodes = table('nodes', input.elements ? input.nodes : [], { nodeType: 'element' })
  const connections = table('connections', input.connections)
  for (const v of values(views)) {
    if (v.layout != null && !['native', 'auto'].includes(v.layout)) error(state, v.id, 'Invalid layout')
    if (v.showNestedRelationships != null && typeof v.showNestedRelationships !== 'boolean')
      error(state, v.id, 'showNestedRelationships must be a boolean')
    if (v.view && !views[v.view] && values(views).filter((w) => w.name === v.view).length !== 1)
      error(state, v.id, 'Missing or ambiguous view')
    if (v.childIds && v.viewpoint && !VIEWPOINTS.some((p) => p.id === v.viewpoint))
      error(state, v.id, 'Unknown viewpoint', 'warning')
  }
  const concept = (id) => elements[id] || rels[id]
  const endpoint = (e) => ({ conceptId: e.id, conceptType: e.type })
  for (const n of values(elements)) {
    if (n.type === 'Junction' && !['or', 'and'].includes(n.junctionType ?? 'and'))
      error(state, n.id, 'Unknown junction')
    if (typeof n.type !== 'string' || !Object.hasOwn(ELEMENT_TYPE_MAP, n.type))
      error(state, n.id, 'Unknown type: ' + n.type)
    const seen = new Set([n.id])
    for (let id = n.parent; id; id = elements[id].parent) {
      if (!elements[id] || seen.has(id)) {
        error(state, n.id, 'Missing parent or parent cycle: ' + id)
        delete n.parent
        break
      }
      seen.add(id)
    }
  }
  for (const r of values(rels)) {
    r.sourceId ??= r.from
    r.targetId ??= r.to
    if (typeof r.type === 'string' && !r.type.endsWith('Relationship')) r.type += 'Relationship'
  }
  for (const r of values(rels)) {
    const a = concept(r.sourceId),
      b = concept(r.targetId)
    if (!a || !b) {
      error(state, r.id, 'Missing endpoint: ' + (!a ? r.sourceId : r.targetId))
      continue
    }
    if (
      !RELATIONSHIP_TYPE_NAMES.includes(r.type) ||
      ![a, b].every(
        (e) => Object.hasOwn(ELEMENT_TYPE_MAP, e.type) || RELATIONSHIP_TYPE_NAMES.includes(e.type),
      ) ||
      !enumerateRelationshipCandidates(endpoint(a), endpoint(b), undefined, [r.type], state).length
    )
      error(state, r.id, 'Disallowed relationship: ' + a.type + ' → ' + r.type + ' → ' + b.type)
    if (r.type === 'AccessRelationship' && ![0, 1, 2, 3].includes(r.accessType ?? 0))
      error(state, r.id, 'Invalid access mode')
    if (r.directed != null && typeof r.directed !== 'boolean') error(state, r.id, 'Invalid direction flag')
    if (r.strength != null && typeof r.strength !== 'string') error(state, r.id, 'Invalid strength')
  }
  const done = new Set(),
    active = new Set()
  function visit(r) {
    if (!r || done.has(r.id)) return
    if (active.has(r.id)) {
      error(state, r.id, 'Circular relationship references')
      return
    }
    active.add(r.id)
    visit(rels[r.sourceId])
    visit(rels[r.targetId])
    active.delete(r.id)
    done.add(r.id)
  }
  values(rels).forEach(visit)
  done.clear()
  active.clear()
  function checkGraph(entry, table, links) {
    if (!entry || done.has(entry.id)) return
    if (active.has(entry.id)) {
      error(state, entry.id, 'Circular diagram references')
      return
    }
    active.add(entry.id)
    for (const key of links) checkGraph(table[entry[key]], table, links)
    active.delete(entry.id)
    done.add(entry.id)
  }
  for (const v of values(views)) {
    const seen = new Set()
    let target = v
    while (target?.view) {
      if (seen.has(target.id)) {
        error(state, v.id, 'Circular view reference')
        break
      }
      seen.add(target.id)
      try {
        target = findView(state, target.view)
      } catch {
        break
      }
    }
  }
  for (const c of values(connections)) checkGraph(c, connections, ['sourceId', 'targetId'])
  for (const n of values(nodes)) {
    checkGraph(n, nodes, ['parentId'])
    if (n.parentId && n.parentId !== n.viewId && nodes[n.parentId]?.viewId !== n.viewId)
      error(state, n.id, 'Missing diagram parent')
  }
  for (const n of values(nodes)) {
    if (!views[n.viewId]) error(state, n.id, 'Missing view')
    if (
      n.bounds &&
      (!Number.isFinite(n.bounds.width) ||
        !Number.isFinite(n.bounds.height) ||
        n.bounds.width <= 0 ||
        n.bounds.height <= 0 ||
        !Number.isFinite(n.bounds.x ?? 0) ||
        !Number.isFinite(n.bounds.y ?? 0))
    ) {
      error(state, n.id, 'Invalid dimensions')
      delete n.bounds
    }
    if (n.nodeType === 'ref' && !views[n.refViewId]) error(state, n.id, 'Missing target view: ' + n.refViewId)
    if (n.nodeType === 'element' && !elements[n.elementId])
      error(state, n.id, 'Missing concept: ' + n.elementId)
    if (n.imagePath && !Object.hasOwn(state.assets, n.imagePath))
      error(state, n.id, 'Missing image: ' + n.imagePath, 'warning')
    if (elements[n.elementId] && !allowed(views[n.viewId]?.viewpoint, elements[n.elementId].type))
      error(state, n.id, 'Outside the viewpoint', 'warning')
  }
  for (const e of values(connections)) {
    if (e.relationshipId && !rels[e.relationshipId])
      error(state, e.id, 'Missing relationship: ' + e.relationshipId)
    for (const key of ['sourceId', 'targetId']) {
      const target = nodes[e[key]] || connections[e[key]]
      if (!target || target.viewId !== e.viewId) error(state, e.id, 'Missing diagram endpoint: ' + e[key])
      else if (
        rels[e.relationshipId] &&
        rels[e.relationshipId][key] !== (target.elementId || target.relationshipId)
      )
        error(state, e.id, 'Inconsistent diagram endpoint: ' + e[key])
    }
  }
  for (const entry of [...values(nodes), ...values(connections)])
    if (entry.labelExpression) {
      for (const issue of evaluateLabelExpression(state, entry.id, entry.labelExpression).diagnostics)
        error(state, entry.id, issue.message, issue.severity)
    }
  return state
}
export function validate(input) {
  const state = normalize(input)
  for (const view of values(state.views))
    if (!isDiagram(state, view) && !view.view) {
      try {
        state.issues.push(...select(state, view).issues)
      } catch (e) {
        error(state, view.id, e.message)
      }
    }
  return state.issues
}
export function isDiagram(state, v) {
  return Array.isArray(v.childIds) || values(state.nodes).some((n) => n.viewId === v.id)
}
export function findView(state, name) {
  if (state.views[name]) return state.views[name]
  const matches = values(state.views).filter((v) => v.name === name)
  if (matches.length !== 1) throw Error('Unknown or ambiguous view: ' + name)
  return matches[0]
}
export function select(state, v) {
  const all = values(state.elements),
    rels = values(state.relationships),
    issues = []
  for (const field of ['include', 'exclude', 'expand', 'excludeEdges'])
    if (
      v[field] != null &&
      !(field === 'expand' && typeof v[field] === 'boolean') &&
      (!Array.isArray(v[field]) || !v[field].every((s) => typeof s === 'string'))
    )
      throw Error(field + ' must be an array of strings')
  const issue = (id, message, severity = 'warning') => issues.push({ id, message, severity })
  for (const [key, allowed] of Object.entries({
    direction: ['LR', 'TB'],
    routing: ['ortho', 'spline'],
    viewpointMode: ['filter', 'validate'],
  })) {
    if (v[key] != null && !allowed.includes(v[key])) issue(v.id || 'view', key + ' is invalid', 'error')
  }
  const vp = v.viewpoint
  if (vp && !VIEWPOINTS.some((p) => p.id === vp)) issue(vp, 'Unknown viewpoint')
  function match(s) {
    if (s === '*') return all.map((e) => e.id)
    for (const key of ['type', 'tag', 'layer'])
      if (s.startsWith(key + ':')) {
        const value = s.slice(key.length + 1)
        return all
          .filter((e) =>
            key === 'type'
              ? e.type === value
              : key === 'tag'
                ? e.tags?.includes(value)
                : ELEMENT_TYPE_MAP[e.type]?.layer === value,
          )
          .map((e) => e.id)
      }
    const ref = s
      .replace(/^->|->$/g, '')
      .trim()
      .replace(/\.\*\*?$/, '')
    const candidates = state.elements[ref] ? [state.elements[ref]] : all.filter((e) => e.name === ref)
    if (candidates.length !== 1) {
      issue(ref, 'Unknown or ambiguous selector', 'error')
      return []
    }
    const id = candidates[0].id
    if (s.endsWith('.*') || s.endsWith('.**'))
      return all
        .filter((n) => {
          for (let p = n.parent; p; p = state.elements[p]?.parent) {
            if (p === id) return true
            if (s.endsWith('.*')) break
          }
          return false
        })
        .map((e) => e.id)
    return [
      id,
      ...rels.flatMap((r) =>
        s.startsWith('->') && r.targetId === id
          ? [r.sourceId]
          : s.endsWith('->') && r.sourceId === id
            ? [r.targetId]
            : [],
      ),
    ]
  }
  const ids = new Set((v.include ?? ['*']).flatMap(match))
  for (const id of (v.exclude || []).flatMap(match)) ids.delete(id)
  const nodes = []
  for (const e of all)
    if (ids.has(e.id)) {
      if (!allowed(vp, e.type)) {
        if (v.viewpointMode !== 'validate') continue
        issue(e.id, 'Element outside viewpoint ' + vp)
      }
      nodes.push({
        ...e.style,
        id: e.id,
        elementId: e.id,
        nodeType: 'element',
        figureType: e.figureType ?? e.style?.figureType,
        parent: e.parent,
      })
    }
  const visible = new Set(nodes.map((n) => n.id))
  for (const n of nodes) if (!visible.has(n.parent)) delete n.parent
  const remaining = rels.filter((r) => !v.excludeEdges?.includes(r.id))
  // Add higher-order endpoints only after their own endpoints enter the view.
  const links = []
  for (let changed = true; changed;) {
    changed = false
    for (const r of remaining)
      if (!visible.has(r.id) && visible.has(r.sourceId) && visible.has(r.targetId)) {
        links.push(r)
        visible.add(r.id)
        changed = true
      }
  }
  const targeted = new Set(links.flatMap((r) => [r.sourceId, r.targetId]))
  const groups = groupBy(links, (r) =>
    JSON.stringify([
      r.sourceId,
      r.targetId,
      r.type,
      r.accessType ?? 0,
      r.strength ?? '',
      !!r.directed,
      r.profileIds,
      targeted.has(r.id) || v.expand === true || v.expand?.includes?.(r.id) || v.aggregate === false
        ? r.id
        : null,
    ]),
  )
  const edges = [...groups.values()].map((list) => {
    const r = list[0],
      names = new Set(list.map((t) => t.name))
    return {
      id: r.id,
      relationshipId: r.id,
      relations: list.map((t) => t.id),
      from: r.sourceId,
      to: r.targetId,
      label: v.labels?.[r.id] ?? (names.size === 1 ? r.name : list.length + ' relations'),
    }
  })
  return { nodes, edges, issues }
}
