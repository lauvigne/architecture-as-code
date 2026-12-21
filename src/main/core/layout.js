const unique = (a) => [...new Set(a)]
const sum = (a) => a.reduce((x, y) => x + y, 0)
const mean = (a) => sum(a) / a.length
const groupBy = (list, key) => {
  const groups = new Map()
  for (const item of list) {
    const k = key(item)
    if (!groups.has(k)) groups.set(k, [])
    groups.get(k).push(item)
  }
  return groups
}

// PAVA pondéré. Après soustraction des décalages minimaux, la seule
// contrainte restante est x[i] <= x[i+1].
function isotonic(values, weights) {
  const blocks = []
  values.forEach((v, i) => {
    const w = weights[i]
    blocks.push({ w, s: v * w, n: 1 })
    while (blocks.length > 1) {
      const b = blocks.at(-1),
        a = blocks.at(-2)
      if (a.s / a.w <= b.s / b.w) break
      a.w += b.w
      a.s += b.s
      a.n += b.n
      blocks.pop()
    }
  })
  return blocks.flatMap((b) => Array(b.n).fill(b.s / b.w))
}

function layered(items, pairs, horizontal, gap) {
  const children = new Map(items.map((n) => [n, []]))
  for (const [a, b] of pairs) if (a !== b) children.get(a).push(b)
  const active = new Set(),
    done = new Set(),
    order = [],
    dag = []
  function visit(n) {
    if (done.has(n)) return
    active.add(n)
    for (const t of children.get(n)) {
      if (active.has(t)) dag.push([t, n])
      else {
        visit(t)
        dag.push([n, t])
      }
    }
    active.delete(n)
    done.add(n)
    order.unshift(n)
  }
  items.forEach(visit)
  const out = groupBy(dag, (p) => p[0])
  for (const n of items) n.rank = 0
  for (const n of order) for (const [, t] of out.get(n) || []) t.rank = Math.max(t.rank, n.rank + 1)
  const ranks = Array.from({ length: Math.max(...items.map((n) => n.rank)) + 1 }, () => [])
  for (const n of items) ranks[n.rank].push(n)
  // Garder les voisinages hors des nœuds. Les liens réciproques entre
  // objets créeraient un cycle même pour une simple arête A → B.
  const prev = new Map(),
    next = new Map()
  function connect(a, b) {
    if (!next.has(a)) next.set(a, [])
    if (!prev.has(b)) prev.set(b, [])
    next.get(a).push(b)
    prev.get(b).push(a)
  }
  for (let [a, b] of dag) {
    for (let r = a.rank + 1; r < b.rank; r++) {
      const dummy = { w: 4, h: 4 }
      ranks[r].push(dummy)
      connect(a, dummy)
      a = dummy
    }
    connect(a, b)
  }
  const number = (row) => row.forEach((n, i) => (n.pos = i))
  ranks.forEach(number)
  const reverse = [...ranks].reverse()
  // L'ordre de référence est conservé en cas d'égalité des barycentres.
  for (let pass = 0; pass < 16; pass++) {
    const neighbors = pass % 2 ? next : prev
    for (const row of pass % 2 ? reverse : ranks) {
      for (const n of row) {
        const adjacent = neighbors.get(n)
        n.score = adjacent ? mean(adjacent.map((t) => t.pos)) : n.pos
      }
      row.sort((a, b) => a.score - b.score)
      number(row)
    }
  }
  const breadth = (n) => (horizontal ? n.h : n.w),
    depth = (n) => (horizontal ? n.w : n.h)
  const crossGap = 48
  for (const row of ranks) {
    let x = 0
    for (const n of row) {
      n.offset = x + breadth(n) / 2
      x += breadth(n) + crossGap
    }
    for (const n of row) n.center = n.offset - (x - crossGap) / 2
  }
  for (let k = 0; k < 8; k++)
    for (const row of k % 2 ? reverse : ranks) {
      const weights = []
      const targets = row.map((n) => {
        const adj = (prev.get(n) || []).concat(next.get(n) || [])
        weights.push(1 + adj.length)
        return mean([n.center, ...adj.map((t) => t.center)]) - n.offset
      })
      isotonic(targets, weights).forEach((v, i) => (row[i].center = v + row[i].offset))
    }
  const start = Math.min(...items.map((n) => n.center - breadth(n) / 2))
  let y = 0
  for (const row of ranks) {
    const size = Math.max(...row.map(depth))
    for (const n of row) {
      const u = Math.round(n.center - breadth(n) / 2 - start),
        v = Math.round(y + (size - depth(n)) / 2)
      n.x = horizontal ? v : u
      n.y = horizontal ? u : v
    }
    y += size + gap
  }
}

const right = (b) => b.x + b.w,
  bottom = (b) => b.y + b.h,
  cx = (b) => b.x + b.w / 2,
  cy = (b) => b.y + b.h / 2
const pad = (b, d) => ({ x: b.x - d, y: b.y - d, w: b.w + 2 * d, h: b.h + 2 * d })
const overlap = (a, b) => a.x < right(b) && b.x < right(a) && a.y < bottom(b) && b.y < bottom(a)
const segment = (a, b) => ({
  x: Math.min(a.x, b.x),
  y: Math.min(a.y, b.y),
  w: Math.abs(a.x - b.x),
  h: Math.abs(a.y - b.y),
})
const distance = (a, b) => Math.abs(a.x - b.x) + Math.abs(a.y - b.y)
const header = 36
const width = (s) =>
  sum(
    Array.from(String(s), (c) =>
      /[ilI., ']/.test(c) ? 4 : /[MW@%]/.test(c) ? 13 : c.codePointAt(0) > 1024 ? 16 : 9,
    ),
  )
function wrap(text, max) {
  const lines = []
  let line = ''
  for (const word of String(text).split(/\s+/)) {
    if (line && width(line + ' ' + word) > max) {
      lines.push(line)
      line = ''
    }
    if (line) line += ' '
    for (const c of word) {
      if (width(line + c) > max) {
        lines.push(line)
        line = ''
      }
      line += c
    }
  }
  if (line) lines.push(line)
  return lines
}
// Disposer chaque niveau après ses enfants. Une relation transversale
// devient une contrainte entre les deux branches de leur ancêtre commun.
function place(graph, spec, extra) {
  const nodes = graph.nodes.map((n) => spec.measure(n, spec))
  const byId = new Map(nodes.map((n) => [n.id, n])),
    groups = groupBy(nodes, (n) => n.parent)
  const horizontal = graph.direction === 'LR'
  function placeLevel(parent) {
    const row = groups.get(parent)
    if (!row) return
    for (const n of row) placeLevel(n.id)
    function child(id) {
      let n = byId.get(id)
      while (n && n.parent !== parent) n = byId.get(n.parent)
      return n
    }
    const pairs = graph.edges.map((e) => [child(e.from), child(e.to)]).filter(([a, b]) => a && b && a !== b)
    layered(row, pairs, horizontal, (horizontal ? 164 : 96) + extra)
    if (parent != null) {
      const n = byId.get(parent),
        margin = 32 + extra / 2
      n.group = true
      n.w = Math.max(width(n.title) + 50, Math.max(...row.map(right)) + 2 * margin)
      n.h = Math.max(...row.map(bottom)) + 2 * margin + header
      for (const t of row) {
        t.x += margin
        t.y += margin + header
      }
    }
  }
  placeLevel(undefined)
  function shift(id, x, y) {
    for (const n of groups.get(id) || []) {
      n.x += x
      n.y += y
      shift(n.id, n.x, n.y)
    }
  }
  shift(undefined, 0, 0)
  return { nodes, byId }
}

// Recherche sur une grille de visibilité. L'état conserve l'axe d'arrivée
// pour pondérer les virages et privilégier les segments encore libres.
function heapPush(h, item) {
  let i = h.length
  while (i && h[(i - 1) >> 1].cost > item.cost) {
    h[i] = h[(i - 1) >> 1]
    i = (i - 1) >> 1
  }
  h[i] = item
}
function heapPop(h) {
  const head = h[0],
    last = h.pop()
  if (h.length) {
    let i = 0
    while (2 * i + 1 < h.length) {
      let j = 2 * i + 1
      if (j + 1 < h.length && h[j + 1].cost < h[j].cost) j++
      if (h[j].cost >= last.cost) break
      h[i] = h[j]
      i = j
    }
    h[i] = last
  }
  return head
}
function route(a, b, boxes, used, horizontal, offsets) {
  const ports = (n, output) => {
    const offset = offsets[output ? 0 : 1]
    const x = cx(n) + offset,
      y = cy(n) + offset + (n.group ? header / 2 : 0)
    const sides = [
      [right(n), y, 1, 0],
      [x, bottom(n), 0, 1],
      [n.x, y, -1, 0],
      [x, n.y, 0, -1],
    ]
    return sides.flatMap(([x, y, dx, dy], i) => {
      if (n.group && i === 3) return []
      // Décaler les ancrages déjà occupés, y compris pour les retours de cycle.
      const busy = used.filter((t) =>
        dx ? t.w && (t.x === x || right(t) === x) : t.h && (t.y === y || bottom(t) === y),
      )
      const base = dx ? cy(n) + (n.group ? header / 2 : 0) : cx(n)
      const limit = (dx ? n.h - (n.group ? header : 0) : n.w) / 2 - 12
      const options = [offset, 0, -18, 18, -32, 32, -48, 48, -64, 64].filter((v) => Math.abs(v) <= limit)
      const shift = options.find((v) => busy.every((t) => Math.abs((dx ? t.y : t.x) - base - v) >= 10))
      const fallback = limit < 0 ? 0 : Math.min(limit, Math.max(-limit, offset))
      if (dx) y = base + (shift ?? fallback)
      else x = base + (shift ?? fallback)
      const p = { x, y },
        q = { x: x + dx * 16, y: y + dy * 16 }
      if (boxes.some((t) => t.id !== n.id && overlap(segment(p, q), t))) return []
      const preferred = (horizontal ? 0 : 1) + (output ? 0 : 2)
      return [
        {
          p,
          q,
          i,
          cost: (shift == null ? 120 : 0) + (i === preferred ? 0 : (i + 2) % 4 === preferred ? 88 : 36),
        },
      ]
    })
  }
  const starts = ports(a, true),
    ends = ports(b, false)
  if (a === b) {
    starts.splice(1)
    ends.splice(0, 1)
  }
  const points = starts.concat(ends).map((t) => t.q)
  function axis(key, end) {
    const arr = unique([...boxes.flatMap((t) => [t[key], end(t)]), ...points.map((p) => p[key])]).sort(
      (a, b) => a - b,
    )
    return [
      arr[0] - 24,
      ...arr.flatMap((x, i) => (arr[i + 1] - x > 32 ? [x, (x + arr[i + 1]) / 2] : [x])),
      arr.at(-1) + 24,
    ]
  }
  const xs = axis('x', right),
    ys = axis('y', bottom),
    w = xs.length
  const id = (p) => ys.indexOf(p.y) * w + xs.indexOf(p.x)
  const endMap = new Map(ends.map((t) => [id(t.q), t]))
  const best = new Map(),
    heap = []
  function push(pos, dir, p, cost, prev) {
    const k = pos * 2 + dir
    if ((best.get(k) ?? Infinity) <= cost) return
    best.set(k, cost)
    heapPush(heap, { pos, dir, p, cost, prev })
  }
  for (const t of starts) push(id(t.q), t.i % 2, t.q, t.cost, { p: t.p })
  let target,
    limit = Infinity
  while (heap.length) {
    const cur = heapPop(heap)
    if (cur.cost >= limit) break
    if (cur.cost > best.get(cur.pos * 2 + cur.dir)) continue
    const end = endMap.get(cur.pos)
    if (end) {
      const cost = cur.cost + end.cost + (cur.dir === end.i % 2 ? 0 : 28)
      if (cost < limit) {
        limit = cost
        target = { p: end.p, prev: cur }
      }
    }
    const i = cur.pos % w,
      j = Math.floor(cur.pos / w)
    for (const [u, v] of [
      [i + 1, j],
      [i - 1, j],
      [i, j + 1],
      [i, j - 1],
    ]) {
      if (xs[u] == null || ys[v] == null) continue
      const p = { x: xs[u], y: ys[v] },
        dir = u === i ? 1 : 0,
        s = segment(cur.p, p)
      if (boxes.some((t) => overlap(s, t))) continue
      let cost = cur.cost + distance(cur.p, p) + (dir === cur.dir ? 0 : 32)
      for (const t of used) if (overlap(s, pad(t, 3))) cost += dir === Number(!t.w) ? 36 : 7
      push(v * w + u, dir, p, cost, cur)
    }
  }
  if (!target) return
  const path = []
  for (let t = target; t; t = t.prev) {
    const p = path[0],
      q = path[1]
    if (q && ((q.x === p.x && p.x === t.p.x) || (q.y === p.y && p.y === t.p.y))) path.shift()
    path.unshift(t.p)
  }
  return path
}

function segments(path) {
  return path.slice(1).map((b, i) => segment(path[i], b))
}
function caption(edge, blocks, tracks) {
  const lines = wrap(edge.label, 128)
  if (!lines.length) return
  const w = Math.max(...lines.map(width)) * 0.82 + 16,
    h = lines.length * 15 + 6
  let best,
    score = Infinity
  const parts = segments(edge.points)
  for (const s of parts) {
    for (const f of [0.5, 0.32, 0.68, 0.15, 0.85]) {
      const x = s.x + f * s.w - w / 2,
        y = s.y + f * s.h - h / 2
      for (const d of [0, 1, -1, 2, -2]) {
        const box = { x: x + (s.h ? d * (w / 2 + 6) : 0), y: y + (s.w ? d * (h / 2 + 5) : 0), w, h, lines }
        const cost =
          blocks.filter((b) => overlap(pad(box, 3), b)).length * 1e5 +
          tracks.filter((t) => overlap(box, t)).length * 25 +
          Math.abs(d) * 18 +
          Math.abs(0.5 - f) * 10 +
          Math.max(0, (s.w ? w : h) + 14 - s.w - s.h)
        if (cost < score) {
          score = cost
          best = box
        }
      }
    }
  }
  blocks.push(best)
  return best
}

function layout(graph, spec = {}) {
  const horizontal = graph.direction === 'LR'
  for (const extra of [0, 64, 160]) {
    const { nodes, byId } = place(graph, spec, extra)
    const blocks = nodes.map((n) => (n.group ? { ...n, h: header } : n))
    const boxes = blocks.map((n) => ({ ...pad(n, 10), id: n.id }))
    const used = [],
      edges = []
    // Ordonner les ports selon la position des voisins pour éviter les
    // croisements artificiels juste avant l’entrée dans une forme.
    const offset = new Map(graph.edges.map((e) => [e, [0, 0]]))
    for (const [side, other, k] of [
      ['from', 'to', 0],
      ['to', 'from', 1],
    ]) {
      const coordinate = horizontal ? cy : cx
      for (const list of groupBy(graph.edges, (e) => e[side]).values()) {
        list.sort((a, b) => coordinate(byId.get(a[other])) - coordinate(byId.get(b[other])))
        list.forEach(
          (e, i) => (offset.get(e)[k] = (i - (list.length - 1) / 2) * Math.min(24, 60 / list.length)),
        )
      }
    }
    let failure
    for (const e of graph.edges) {
      const points = route(byId.get(e.from), byId.get(e.to), boxes, used, horizontal, offset.get(e))
      if (!points) {
        failure = e
        break
      }
      edges.push({ ...e, points })
      used.push(...segments(points))
    }
    if (failure) {
      if (extra === 160) throw new Error('Routage impossible : ' + failure.from + ' → ' + failure.to)
      continue
    }
    for (const e of edges) e.caption = caption(e, blocks, used)
    const bounds = nodes.concat(blocks, used)
    const x = Math.min(0, ...bounds.map((b) => b.x)) - 28,
      y = Math.min(0, ...bounds.map((b) => b.y)) - 28
    return {
      ...graph,
      nodes,
      edges,
      x,
      y,
      w: Math.max(0, ...bounds.map(right)) - x + 28,
      h: Math.max(0, ...bounds.map(bottom)) - y + 28,
    }
  }
}

const esc = (s) =>
  String(s)
    .replace(/[\x00-\x08\x0b\x0c\x0e-\x1f]/g, '')
    .replace(/[<>&"']/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&apos;' })[c])
const xy = (p) => p.x + ' ' + p.y
function pathData(ps, curved) {
  if (!curved) return 'M' + ps.map(xy).join(' L')
  let d = 'M' + xy(ps[0])
  for (let i = 1; i < ps.length - 1; i++) {
    const p = ps[i],
      a = ps[i - 1],
      b = ps[i + 1]
    const radius = Math.min(36, distance(a, p) / 2, distance(b, p) / 2)
    const near = (t) => ({ x: p.x + radius * Math.sign(t.x - p.x), y: p.y + radius * Math.sign(t.y - p.y) })
    d += ' L' + xy(near(a)) + ' C' + xy(p) + ' ' + xy(p) + ' ' + xy(near(b))
  }
  const last = ps.at(-1)
  if (ps.length === 2) {
    const mid = { x: (ps[0].x + last.x) / 2, y: (ps[0].y + last.y) / 2 }
    return d + ' C' + xy(mid) + ' ' + xy(mid) + ' ' + xy(last)
  }
  return d + ' L' + xy(last)
}

export {
  layout,
  isotonic,
  groupBy,
  unique,
  esc,
  pathData,
  wrap,
  width,
  route,
  caption,
  segments,
  xy,
  header,
  cx,
  cy,
}
