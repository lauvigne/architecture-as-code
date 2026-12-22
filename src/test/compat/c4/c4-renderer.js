/*! Architecture as Code · généré depuis src/main/c4 et src/main/core. npm run sync:c4 */
;(function(factory){
if(typeof module==='object'&&module.exports)module.exports=factory();else if(typeof define==='function'&&define.amd)define([],factory);else globalThis.C4=factory()
})(function(){function require(name){throw Error(name)} const module={exports:{}},exports=module.exports;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/main/c4/index.js
var index_exports = {};
__export(index_exports, {
  computeView: () => computeView,
  isotonic: () => isotonic,
  layout: () => layout2,
  render: () => render,
  toSVG: () => toSVG,
  validate: () => validate
});
module.exports = __toCommonJS(index_exports);

// src/main/core/layout.js
var unique = (a) => [...new Set(a)];
var sum = (a) => a.reduce((x, y) => x + y, 0);
var mean = (a) => sum(a) / a.length;
var groupBy = (list, key) => {
  const groups = /* @__PURE__ */ new Map();
  for (const item of list) {
    const k = key(item);
    if (!groups.has(k)) groups.set(k, []);
    groups.get(k).push(item);
  }
  return groups;
};
function isotonic(values, weights) {
  const blocks = [];
  values.forEach((v, i) => {
    const w = weights[i];
    blocks.push({ w, s: v * w, n: 1 });
    while (blocks.length > 1) {
      const b = blocks.at(-1), a = blocks.at(-2);
      if (a.s / a.w <= b.s / b.w) break;
      a.w += b.w;
      a.s += b.s;
      a.n += b.n;
      blocks.pop();
    }
  });
  return blocks.flatMap((b) => Array(b.n).fill(b.s / b.w));
}
function layered(items, pairs, horizontal, gap) {
  const children = new Map(items.map((n) => [n, []]));
  for (const [a, b] of pairs) if (a !== b) children.get(a).push(b);
  const active = /* @__PURE__ */ new Set(), done = /* @__PURE__ */ new Set(), order = [], dag = [];
  function visit(n) {
    if (done.has(n)) return;
    active.add(n);
    for (const t of children.get(n)) {
      if (active.has(t)) dag.push([t, n]);
      else {
        visit(t);
        dag.push([n, t]);
      }
    }
    active.delete(n);
    done.add(n);
    order.unshift(n);
  }
  items.forEach(visit);
  const out = groupBy(dag, (p) => p[0]);
  for (const n of items) n.rank = 0;
  for (const n of order) for (const [, t] of out.get(n) || []) t.rank = Math.max(t.rank, n.rank + 1);
  const ranks = Array.from({ length: Math.max(...items.map((n) => n.rank)) + 1 }, () => []);
  for (const n of items) ranks[n.rank].push(n);
  const prev = /* @__PURE__ */ new Map(), next = /* @__PURE__ */ new Map();
  function connect(a, b) {
    if (!next.has(a)) next.set(a, []);
    if (!prev.has(b)) prev.set(b, []);
    next.get(a).push(b);
    prev.get(b).push(a);
  }
  for (let [a, b] of dag) {
    for (let r = a.rank + 1; r < b.rank; r++) {
      const dummy = { w: 4, h: 4 };
      ranks[r].push(dummy);
      connect(a, dummy);
      a = dummy;
    }
    connect(a, b);
  }
  const number = (row) => row.forEach((n, i) => n.pos = i);
  ranks.forEach(number);
  const reverse = [...ranks].reverse();
  for (let pass = 0; pass < 16; pass++) {
    const neighbors = pass % 2 ? next : prev;
    for (const row of pass % 2 ? reverse : ranks) {
      for (const n of row) {
        const adjacent = neighbors.get(n);
        n.score = adjacent ? mean(adjacent.map((t) => t.pos)) : n.pos;
      }
      row.sort((a, b) => a.score - b.score);
      number(row);
    }
  }
  const breadth = (n) => horizontal ? n.h : n.w, depth = (n) => horizontal ? n.w : n.h;
  const crossGap = 48;
  for (const row of ranks) {
    let x = 0;
    for (const n of row) {
      n.offset = x + breadth(n) / 2;
      x += breadth(n) + crossGap;
    }
    for (const n of row) n.center = n.offset - (x - crossGap) / 2;
  }
  for (let k = 0; k < 8; k++)
    for (const row of k % 2 ? reverse : ranks) {
      const weights = [];
      const targets = row.map((n) => {
        const adj = (prev.get(n) || []).concat(next.get(n) || []);
        weights.push(1 + adj.length);
        return mean([n.center, ...adj.map((t) => t.center)]) - n.offset;
      });
      isotonic(targets, weights).forEach((v, i) => row[i].center = v + row[i].offset);
    }
  const start = Math.min(...items.map((n) => n.center - breadth(n) / 2));
  let y = 0;
  for (const row of ranks) {
    const size = Math.max(...row.map(depth));
    for (const n of row) {
      const u = Math.round(n.center - breadth(n) / 2 - start), v = Math.round(y + (size - depth(n)) / 2);
      n.x = horizontal ? v : u;
      n.y = horizontal ? u : v;
    }
    y += size + gap;
  }
}
var right = (b) => b.x + b.w;
var bottom = (b) => b.y + b.h;
var cx = (b) => b.x + b.w / 2;
var cy = (b) => b.y + b.h / 2;
var pad = (b, d) => ({ x: b.x - d, y: b.y - d, w: b.w + 2 * d, h: b.h + 2 * d });
var overlap = (a, b) => a.x < right(b) && b.x < right(a) && a.y < bottom(b) && b.y < bottom(a);
var segment = (a, b) => ({
  x: Math.min(a.x, b.x),
  y: Math.min(a.y, b.y),
  w: Math.abs(a.x - b.x),
  h: Math.abs(a.y - b.y)
});
var distance = (a, b) => Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
var header = 36;
var width = (s) => sum(
  Array.from(
    String(s),
    (c) => /[ilI., ']/.test(c) ? 4 : /[MW@%]/.test(c) ? 13 : c.codePointAt(0) > 1024 ? 16 : 9
  )
);
function wrap(text2, max) {
  const lines = [];
  let line = "";
  for (const word of String(text2).split(/\s+/)) {
    if (line && width(line + " " + word) > max) {
      lines.push(line);
      line = "";
    }
    if (line) line += " ";
    for (const c of word) {
      if (width(line + c) > max) {
        lines.push(line);
        line = "";
      }
      line += c;
    }
  }
  if (line) lines.push(line);
  return lines;
}
function place(graph, spec, extra) {
  const nodes = graph.nodes.map((n) => spec.measure(n, spec));
  const byId = new Map(nodes.map((n) => [n.id, n])), groups = groupBy(nodes, (n) => n.parent);
  const horizontal = graph.direction === "LR";
  function placeLevel(parent) {
    const row = groups.get(parent);
    if (!row) return;
    for (const n of row) placeLevel(n.id);
    function child(id) {
      let n = byId.get(id);
      while (n && n.parent !== parent) n = byId.get(n.parent);
      return n;
    }
    const pairs = graph.edges.map((e) => [child(e.from), child(e.to)]).filter(([a, b]) => a && b && a !== b);
    layered(row, pairs, horizontal, (horizontal ? 164 : 96) + extra);
    if (parent != null) {
      const n = byId.get(parent), margin = 32 + extra / 2;
      n.group = true;
      n.w = Math.max(width(n.title) + 50, Math.max(...row.map(right)) + 2 * margin);
      n.h = Math.max(...row.map(bottom)) + 2 * margin + header;
      for (const t of row) {
        t.x += margin;
        t.y += margin + header;
      }
    }
  }
  placeLevel(void 0);
  function shift(id, x, y) {
    for (const n of groups.get(id) || []) {
      n.x += x;
      n.y += y;
      shift(n.id, n.x, n.y);
    }
  }
  shift(void 0, 0, 0);
  return { nodes, byId };
}
function heapPush(h, item) {
  let i = h.length;
  while (i && h[i - 1 >> 1].cost > item.cost) {
    h[i] = h[i - 1 >> 1];
    i = i - 1 >> 1;
  }
  h[i] = item;
}
function heapPop(h) {
  const head = h[0], last = h.pop();
  if (h.length) {
    let i = 0;
    while (2 * i + 1 < h.length) {
      let j = 2 * i + 1;
      if (j + 1 < h.length && h[j + 1].cost < h[j].cost) j++;
      if (h[j].cost >= last.cost) break;
      h[i] = h[j];
      i = j;
    }
    h[i] = last;
  }
  return head;
}
function route(a, b, boxes, used, horizontal, offsets) {
  const ports = (n, output) => {
    const offset = offsets[output ? 0 : 1];
    const x = cx(n) + offset, y = cy(n) + offset + (n.group ? header / 2 : 0);
    const sides = [
      [right(n), y, 1, 0],
      [x, bottom(n), 0, 1],
      [n.x, y, -1, 0],
      [x, n.y, 0, -1]
    ];
    return sides.flatMap(([x2, y2, dx, dy], i) => {
      if (n.group && i === 3) return [];
      const busy = used.filter(
        (t) => dx ? t.w && (t.x === x2 || right(t) === x2) : t.h && (t.y === y2 || bottom(t) === y2)
      );
      const base = dx ? cy(n) + (n.group ? header / 2 : 0) : cx(n);
      const limit2 = (dx ? n.h - (n.group ? header : 0) : n.w) / 2 - 12;
      const options = [offset, 0, -18, 18, -32, 32, -48, 48, -64, 64].filter((v) => Math.abs(v) <= limit2);
      const shift = options.find((v) => busy.every((t) => Math.abs((dx ? t.y : t.x) - base - v) >= 10));
      const fallback = limit2 < 0 ? 0 : Math.min(limit2, Math.max(-limit2, offset));
      if (dx) y2 = base + (shift ?? fallback);
      else x2 = base + (shift ?? fallback);
      const p = { x: x2, y: y2 }, q = { x: x2 + dx * 16, y: y2 + dy * 16 };
      if (boxes.some((t) => t.id !== n.id && overlap(segment(p, q), t))) return [];
      const preferred = (horizontal ? 0 : 1) + (output ? 0 : 2);
      return [
        {
          p,
          q,
          i,
          cost: (shift == null ? 120 : 0) + (i === preferred ? 0 : (i + 2) % 4 === preferred ? 88 : 36)
        }
      ];
    });
  };
  const starts = ports(a, true), ends = ports(b, false);
  if (a === b) {
    starts.splice(1);
    ends.splice(0, 1);
  }
  const points = starts.concat(ends).map((t) => t.q);
  function axis(key, end) {
    const arr = unique([...boxes.flatMap((t) => [t[key], end(t)]), ...points.map((p) => p[key])]).sort(
      (a2, b2) => a2 - b2
    );
    return [
      arr[0] - 24,
      ...arr.flatMap((x, i) => arr[i + 1] - x > 32 ? [x, (x + arr[i + 1]) / 2] : [x]),
      arr.at(-1) + 24
    ];
  }
  const xs = axis("x", right), ys = axis("y", bottom), w = xs.length;
  const id = (p) => ys.indexOf(p.y) * w + xs.indexOf(p.x);
  const endMap = new Map(ends.map((t) => [id(t.q), t]));
  const best = /* @__PURE__ */ new Map(), heap = [];
  function push(pos, dir, p, cost, prev) {
    const k = pos * 2 + dir;
    if ((best.get(k) ?? Infinity) <= cost) return;
    best.set(k, cost);
    heapPush(heap, { pos, dir, p, cost, prev });
  }
  for (const t of starts) push(id(t.q), t.i % 2, t.q, t.cost, { p: t.p });
  let target, limit = Infinity;
  while (heap.length) {
    const cur = heapPop(heap);
    if (cur.cost >= limit) break;
    if (cur.cost > best.get(cur.pos * 2 + cur.dir)) continue;
    const end = endMap.get(cur.pos);
    if (end) {
      const cost = cur.cost + end.cost + (cur.dir === end.i % 2 ? 0 : 28);
      if (cost < limit) {
        limit = cost;
        target = { p: end.p, prev: cur };
      }
    }
    const i = cur.pos % w, j = Math.floor(cur.pos / w);
    for (const [u, v] of [
      [i + 1, j],
      [i - 1, j],
      [i, j + 1],
      [i, j - 1]
    ]) {
      if (xs[u] == null || ys[v] == null) continue;
      const p = { x: xs[u], y: ys[v] }, dir = u === i ? 1 : 0, s = segment(cur.p, p);
      if (boxes.some((t) => overlap(s, t))) continue;
      let cost = cur.cost + distance(cur.p, p) + (dir === cur.dir ? 0 : 32);
      for (const t of used) if (overlap(s, pad(t, 3))) cost += dir === Number(!t.w) ? 36 : 7;
      push(v * w + u, dir, p, cost, cur);
    }
  }
  if (!target) return;
  const path = [];
  for (let t = target; t; t = t.prev) {
    const p = path[0], q = path[1];
    if (q && (q.x === p.x && p.x === t.p.x || q.y === p.y && p.y === t.p.y)) path.shift();
    path.unshift(t.p);
  }
  return path;
}
function segments(path) {
  return path.slice(1).map((b, i) => segment(path[i], b));
}
function caption(edge, blocks, tracks) {
  const lines = wrap(edge.label, 128);
  if (!lines.length) return;
  const w = Math.max(...lines.map(width)) * 0.82 + 16, h = lines.length * 15 + 6;
  let best, score = Infinity;
  const parts = segments(edge.points);
  for (const s of parts) {
    for (const f of [0.5, 0.32, 0.68, 0.15, 0.85]) {
      const x = s.x + f * s.w - w / 2, y = s.y + f * s.h - h / 2;
      for (const d of [0, 1, -1, 2, -2]) {
        const box = { x: x + (s.h ? d * (w / 2 + 6) : 0), y: y + (s.w ? d * (h / 2 + 5) : 0), w, h, lines };
        const cost = blocks.filter((b) => overlap(pad(box, 3), b)).length * 1e5 + tracks.filter((t) => overlap(box, t)).length * 25 + Math.abs(d) * 18 + Math.abs(0.5 - f) * 10 + Math.max(0, (s.w ? w : h) + 14 - s.w - s.h);
        if (cost < score) {
          score = cost;
          best = box;
        }
      }
    }
  }
  blocks.push(best);
  return best;
}
function layout(graph, spec = {}) {
  const horizontal = graph.direction === "LR";
  for (const extra of [0, 64, 160]) {
    const { nodes, byId } = place(graph, spec, extra);
    const blocks = nodes.map((n) => n.group ? { ...n, h: header } : n);
    const boxes = blocks.map((n) => ({ ...pad(n, 10), id: n.id }));
    const used = [], edges = [];
    const offset = new Map(graph.edges.map((e) => [e, [0, 0]]));
    for (const [side, other, k] of [
      ["from", "to", 0],
      ["to", "from", 1]
    ]) {
      const coordinate = horizontal ? cy : cx;
      for (const list of groupBy(graph.edges, (e) => e[side]).values()) {
        list.sort((a, b) => coordinate(byId.get(a[other])) - coordinate(byId.get(b[other])));
        list.forEach(
          (e, i) => offset.get(e)[k] = (i - (list.length - 1) / 2) * Math.min(24, 60 / list.length)
        );
      }
    }
    let failure;
    for (const e of graph.edges) {
      const points = route(byId.get(e.from), byId.get(e.to), boxes, used, horizontal, offset.get(e));
      if (!points) {
        failure = e;
        break;
      }
      edges.push({ ...e, points });
      used.push(...segments(points));
    }
    if (failure) {
      if (extra === 160) throw new Error("Routage impossible : " + failure.from + " \u2192 " + failure.to);
      continue;
    }
    for (const e of edges) e.caption = caption(e, blocks, used);
    const bounds = nodes.concat(blocks, used);
    const x = Math.min(0, ...bounds.map((b) => b.x)) - 28, y = Math.min(0, ...bounds.map((b) => b.y)) - 28;
    return {
      ...graph,
      nodes,
      edges,
      x,
      y,
      w: Math.max(0, ...bounds.map(right)) - x + 28,
      h: Math.max(0, ...bounds.map(bottom)) - y + 28
    };
  }
}
var esc = (s) => String(s).replace(/[\x00-\x08\x0b\x0c\x0e-\x1f]/g, "").replace(/[<>&"']/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&apos;" })[c]);
var xy = (p) => p.x + " " + p.y;
function pathData(ps, curved) {
  if (!curved) return "M" + ps.map(xy).join(" L");
  let d = "M" + xy(ps[0]);
  for (let i = 1; i < ps.length - 1; i++) {
    const p = ps[i], a = ps[i - 1], b = ps[i + 1];
    const radius = Math.min(36, distance(a, p) / 2, distance(b, p) / 2);
    const near = (t) => ({ x: p.x + radius * Math.sign(t.x - p.x), y: p.y + radius * Math.sign(t.y - p.y) });
    d += " L" + xy(near(a)) + " C" + xy(p) + " " + xy(p) + " " + xy(near(b));
  }
  const last = ps.at(-1);
  if (ps.length === 2) {
    const mid = { x: (ps[0].x + last.x) / 2, y: (ps[0].y + last.y) / 2 };
    return d + " C" + xy(mid) + " " + xy(mid) + " " + xy(last);
  }
  return d + " L" + xy(last);
}

// src/main/resources/c4/c4.json
var c4_default = {
  types: {
    enterprise: {
      label: "Entreprise",
      color: "#415475",
      shape: "box",
      opacity: 0.15
    },
    softwaresystem: {
      label: "Syst\xE8me",
      color: "#2454a5",
      shape: "box",
      opacity: 0.25
    },
    existingsystem: {
      label: "Syst\xE8me existant",
      color: "#50647e",
      shape: "box",
      opacity: 0.15
    },
    container: {
      label: "Conteneur",
      color: "#1466b8",
      shape: "box",
      opacity: 0.2
    },
    component: {
      label: "Composant",
      color: "#6152ac",
      shape: "component",
      opacity: 0.13
    },
    database: {
      label: "Base de donn\xE9es",
      color: "#0c7580",
      shape: "storage",
      opacity: 0.13
    },
    person: {
      label: "Personne",
      color: "#137555",
      shape: "person",
      opacity: 0.13
    },
    staff: {
      label: "Personnel",
      color: "#9b5075",
      shape: "person",
      opacity: 0.13
    },
    mobileApp: {
      label: "Application mobile",
      color: "#1867ae",
      shape: "mobile",
      opacity: 0.13
    },
    spa: {
      label: "Application web",
      color: "#1867ae",
      shape: "browser",
      opacity: 0.13
    },
    system: {
      label: "Syst\xE8me",
      color: "#2454a5",
      shape: "box",
      opacity: 0.25
    },
    group: {
      label: "Entreprise",
      color: "#415475",
      shape: "box",
      opacity: 0.15
    }
  }
};

// src/main/c4/index.js
function layout2(graph, spec = {}) {
  return layout(graph, { ...spec, measure });
}
function measure(n, spec) {
  const type = n.type || "container";
  const style = { ...c4_default.types[type], ...spec.types?.[type], ...n.style };
  const title = String(n.label || n.id);
  const lines = wrap(title, 174), detail = wrap(n.technology || style.label || n.type || "", 180);
  return {
    ...n,
    title,
    lines,
    detail,
    style,
    w: 208,
    h: Math.max(92, 50 + lines.length * 19 + detail.length * 15)
  };
}
function assert(ok, message) {
  if (!ok) throw new Error(message);
}
function index(model, issue = (_id, message) => {
  throw Error(message);
}) {
  if (!Array.isArray(model?.nodes) || !Array.isArray(model.edges ?? [])) {
    issue("model", "Mod\xE8le nodes/edges invalide");
    return;
  }
  const nodes = /* @__PURE__ */ new Map(), ids = /* @__PURE__ */ new Set();
  for (const n of model.nodes) {
    if (typeof n?.id !== "string" || !n.id.trim() || nodes.has(n.id)) {
      issue(n?.id || "model", "Concept invalide ou dupliqu\xE9 : " + n?.id);
      continue;
    }
    nodes.set(n.id, n);
  }
  const ancestors = /* @__PURE__ */ new Map();
  for (const n of nodes.values()) {
    const path = [];
    for (let p = n.parent; p != null; p = nodes.get(p).parent) {
      if (!nodes.has(p)) {
        issue(n.id, "Parent absent : " + p + " (" + n.id + ")");
        break;
      }
      if (path.includes(p)) {
        issue(n.id, "Cycle de parent\xE9 : " + p);
        break;
      }
      path.push(p);
    }
    ancestors.set(n.id, path);
  }
  const edges = (model.edges || []).map((e, i) => {
    const id = e?.id ?? "edge-" + (i + 1);
    if (!id || ids.has(id)) issue(id || "model", "Relation dupliqu\xE9e : " + id);
    ids.add(id);
    for (const k of [e?.from, e?.to])
      if (!nodes.has(k)) issue(id, "R\xE9f\xE9rence absente : " + k + " (" + id + ")");
    return { ...e, id };
  });
  return { nodes, edges, ancestors };
}
function computeView(model, view = {}) {
  if (typeof view === "string") {
    assert(Object.hasOwn(model.views || {}, view), "Vue absente : " + view);
    view = model.views[view];
  }
  return selectView(index(model), view);
}
function selectView({ nodes, edges, ancestors }, view) {
  assert(view && typeof view === "object" && !Array.isArray(view), "Vue invalide");
  const { include = ["*"], exclude = [], hierarchy = "full", direction = "TB", routing = "spline" } = view;
  assert(["full", "parent", "flat"].includes(hierarchy), "Hi\xE9rarchie inconnue : " + hierarchy);
  assert(
    ["TB", "LR"].includes(direction) && ["ortho", "spline"].includes(routing),
    "Direction ou routage invalide"
  );
  const all = [...nodes.keys()];
  function select(s) {
    assert(typeof s === "string", "S\xE9lecteur invalide");
    if (s === "*") return all.filter((id2) => !ancestors.get(id2).length);
    if (s.startsWith("type:")) return all.filter((id2) => nodes.get(id2).type === s.slice(5));
    if (s.startsWith("tag:")) return all.filter((id2) => nodes.get(id2).tags?.includes(s.slice(4)));
    const incoming = s.startsWith("->"), outgoing = s.endsWith("->");
    const base = s.replace(/^->|->$/g, "").trim();
    const id = base.replace(/\.\*\*?$/, "");
    assert(nodes.has(id), "S\xE9lecteur inconnu : " + s);
    if (incoming || outgoing)
      return [
        id,
        ...edges.flatMap(
          (e) => incoming && e.to === id ? [e.from] : outgoing && e.from === id ? [e.to] : []
        )
      ];
    if (base.endsWith(".**")) return all.filter((x) => ancestors.get(x).includes(id));
    if (base.endsWith(".*")) return all.filter((x) => nodes.get(x).parent === id);
    return [id];
  }
  assert(Array.isArray(include) && Array.isArray(exclude), "include et exclude doivent \xEAtre des listes");
  const denied = new Set(exclude.flatMap(select));
  const chosen = new Set(include.flatMap(select).filter((id) => !denied.has(id)));
  const visible = new Set(chosen), expanded = /* @__PURE__ */ new Set();
  for (const id of chosen) {
    const path = ancestors.get(id);
    path.forEach((p) => expanded.add(p));
    for (const p of path.slice(0, hierarchy === "full" ? Infinity : hierarchy === "parent" ? 1 : 0))
      if (!denied.has(p)) visible.add(p);
  }
  function endpoint(id) {
    if (chosen.has(id)) return id;
    if (denied.has(id)) return;
    return ancestors.get(id).find((p) => chosen.has(p) && !expanded.has(p));
  }
  const projected = [];
  for (const e of edges) {
    const from = endpoint(e.from), to = endpoint(e.to);
    if (!from || !to || from === to && (from !== e.from || to !== e.to)) continue;
    if (view.excludeEdges?.includes(e.id)) continue;
    projected.push({ ...e, from, to });
  }
  const groups = groupBy(
    projected,
    (e) => JSON.stringify([e.from, e.to, view.expand === true || view.expand?.includes?.(e.id) ? e.id : null])
  );
  const links = [];
  for (const list of groups.values()) {
    const { from, to, id } = list[0], key = from + "->" + to;
    const labels = unique(list.map((e) => e.label || ""));
    const label = (list.length === 1 ? view.labels?.[id] : void 0) ?? view.labels?.[key] ?? (labels.length === 1 ? labels[0] : list.length + " relations");
    if (!view.excludeEdges?.includes(key)) links.push({ from, to, label, relations: list.map((e) => e.id) });
  }
  return {
    direction,
    routing,
    title: view.title || "",
    edges: links,
    nodes: all.filter((id) => visible.has(id)).map((id) => ({ ...nodes.get(id), parent: ancestors.get(id).find((p) => visible.has(p)) }))
  };
}
function validate(model, specification = {}) {
  const issues = [];
  const graph = index(model, (id, message) => issues.push({ id, severity: "error", message }));
  if (!graph) return issues;
  const valid = issues.length === 0;
  for (const { id, type } of graph.nodes.values())
    if (type && !Object.hasOwn(c4_default.types, type) && !Object.hasOwn(specification.types ?? {}, type))
      issues.push({ id, severity: "warning", message: "Type inconnu : " + type });
  if (valid)
    for (const [id, view] of Object.entries(model.views || {})) {
      try {
        selectView(graph, view);
      } catch (error) {
        issues.push({ id, severity: "error", message: error.message });
      }
    }
  return issues;
}
function rect(x, y, w, h, r, fill, attr = "") {
  return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" fill="' + fill + '" ' + attr + "/>";
}
function text(x, y, value, size, color, weight = 400, anchor = "middle") {
  return '<text x="' + x + '" y="' + y + '" text-anchor="' + anchor + '" font-size="' + size + '" fill="' + color + '" font-weight="' + weight + '">' + esc(value) + "</text>";
}
var glyphs = {
  person: '<circle cx="0" cy="-6" r="5"/><path d="M-10 10Q-10 -1 0 -1T10 10Z"/>',
  mobile: '<rect x="-7" y="-12" width="14" height="24" rx="3"/><path d="M-2 8H2"/>',
  component: '<path d="M-7 -10H10V10H-7ZM-11 -7H-3V-3H-11ZM-11 3H-3V7H-11Z"/>',
  browser: '<rect x="-12" y="-9" width="24" height="18" rx="2"/><path d="M-12 -3H12M-9 -6H-7M-5 -6H-3"/>',
  storage: '<ellipse cy="-7" rx="10" ry="4"/><path d="M-10 -7V7C-10 13 10 13 10 7V-7M-10 0C-10 6 10 6 10 0"/>',
  box: '<path d="M0 -11L11 -5V6L0 12L-11 6V-5ZM-11 -5L0 1L11 -5M0 1V12"/>'
};
function draw(n) {
  const { w, h, style } = n;
  const color = /^#[0-9a-f]{6}$/i.test(style.color) ? style.color : "#2857a1";
  let s = '<g data-node="' + esc(n.id) + '" transform="translate(' + xy(n) + ')"><title>' + esc(n.description || n.title) + "</title>";
  if (n.group) {
    s += rect(
      0,
      0,
      w,
      h,
      12,
      color,
      'fill-opacity="' + (style.opacity == null ? 0.12 : Math.max(0, Math.min(1, Number(style.opacity) || 0))) + '" stroke="' + color + '" stroke-opacity=".4"'
    );
    s += rect(0, 0, w, header, 10, color) + rect(0, 20, w, 16, 0, color);
    s += text(16, 23, n.title, 15, "white", 700, "start");
  } else {
    s += rect(0, 0, w, h, 12, color);
    s += '<g transform="translate(' + w / 2 + ' 20)" fill="none" stroke="white" stroke-width="1.7" stroke-linejoin="round">' + (Object.hasOwn(glyphs, style.shape) ? glyphs[style.shape] : glyphs.box) + "</g>";
    n.lines.forEach((v, i) => s += text(w / 2, 53 + i * 19, v, 15, "white", 700));
    n.detail.forEach((v, i) => s += text(w / 2, 54 + n.lines.length * 19 + i * 15, v, 12, "#eff6ff"));
  }
  return s + "</g>";
}
function toSVG(g) {
  let svg = '<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + esc(g.title || "Diagramme C4") + '" width="' + g.w + '" height="' + g.h + '" viewBox="' + [g.x, g.y, g.w, g.h].join(" ") + '" font-family="Arial, sans-serif">';
  svg += rect(g.x, g.y, g.w, g.h, 0, "#fff");
  const map = new Map(g.nodes.map((n) => [n.id, n]));
  const depth = (n) => n.parent == null ? 0 : 1 + depth(map.get(n.parent));
  for (const n of [...g.nodes].sort((a, b) => depth(a) - depth(b))) svg += draw(n);
  for (const e of g.edges) {
    const p = e.points.at(-1), q = e.points.at(-2), angle = Math.atan2(p.y - q.y, p.x - q.x) * 180 / Math.PI;
    svg += '<g data-from="' + esc(e.from) + '" data-to="' + esc(e.to) + '" data-relations="' + esc(JSON.stringify(e.relations)) + '"><path fill="none" stroke="#354860" stroke-width="1.8" stroke-linejoin="round" d="' + pathData(e.points, g.routing === "spline") + '"/><path fill="#354860" transform="translate(' + xy(p) + ") rotate(" + angle + ')" d="M0 0L-10 -4.5L-8 0L-10 4.5Z"/></g>';
  }
  for (const { caption: c } of g.edges)
    if (c) {
      svg += rect(c.x, c.y, c.w, c.h, 5, "white", 'stroke="#dbe4ef"');
      c.lines.forEach((v, i) => svg += text(cx(c), c.y + 15 + i * 15, v, 12, "#22354d", 500));
    }
  return svg + "</svg>";
}
function render(model, view, spec) {
  return toSVG(layout2(computeView(model, view), spec));
}

return module.exports})
