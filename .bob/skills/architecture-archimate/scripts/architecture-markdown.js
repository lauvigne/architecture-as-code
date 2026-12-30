/*!  */
;(function(factory){
if(typeof module==='object'&&module.exports)module.exports=factory();else if(typeof define==='function'&&define.amd)define([],factory);else globalThis.ArchitectureMarkdown=factory()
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

// src/main/viewer/web.js
var web_exports = {};
__export(web_exports, {
  attach: () => attach,
  compile: () => compile,
  createResolver: () => createResolver,
  createSession: () => createSession,
  hasView: () => hasView,
  mount: () => mount,
  scanPreview: () => scanPreview,
  watch: () => watch
});
module.exports = __toCommonJS(web_exports);

// src/main/core/layout.js
var distance = (a, b) => Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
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

// src/main/viewer/session.js
function createSession(part, engine) {
  const arch = part.type === "archimate";
  const history = [];
  let scene = part.scene, svg = part.svg, focus = null, box = frame(scene);
  function frame(s) {
    return { x: s.x, y: s.y, w: s.w, h: s.h };
  }
  function magnify(ratio, x = 0.5, y = 0.5) {
    const w = Math.min(scene.w * 3, Math.max(scene.w / 20, box.w / ratio)), h = w * scene.h / scene.w;
    box = { x: box.x + (box.w - w) * x, y: box.y + (box.h - h) * y, w, h };
  }
  function pan(dx, dy) {
    box.x -= dx * box.w;
    box.y -= dy * box.h;
  }
  function info() {
    if (!focus) return;
    const id = focus, model = scene.model || part.model;
    const nodes = arch ? Object.values(model.elements) : model.nodes;
    const edges = arch ? Object.values(model.relationships) : (model.edges || []).map((e, i) => ({ ...e, id: e.id ?? "edge-" + (i + 1) }));
    const findConcept = (key) => nodes.find((n) => n.id === key) || edges.find((e) => e.id === key);
    const concept = findConcept(id);
    if (!concept) return;
    const name = (key) => {
      const target = findConcept(key);
      return target?.name || target?.label || key;
    };
    const incoming = [], outgoing = [];
    const visible = new Set(scene.edges.flatMap((e) => e.relations));
    for (const e of edges) {
      const a = e.sourceId ?? e.from, b = e.targetId ?? e.to;
      const item = (k) => ({
        relation: e.id,
        id: k,
        name: name(k),
        visible: visible.has(e.id),
        type: e.type?.replace(/Relationship$/, "") || e.label || "Link"
      });
      if (b === id) incoming.push(item(a));
      if (a === id) outgoing.push(item(b));
    }
    const views = arch ? engine.viewsFor(model, id).filter((v) => v.id !== scene.viewId) : Object.entries(model.views || {}).flatMap(([viewId, view]) => {
      if (viewId === scene.viewId) return [];
      try {
        return engine.computeView(model, view).nodes.some((n) => n.id === id) ? [{ id: viewId, name: view.title || viewId }] : [];
      } catch {
        return [];
      }
    });
    const p = concept.properties || {};
    const properties = Array.isArray(p) ? [...p] : Object.entries(p).map(([key, value]) => ({ key, value }));
    if (edges.includes(concept)) {
      const source = concept.sourceId ?? concept.from, target = concept.targetId ?? concept.to;
      properties.unshift({ key: "Source", value: name(source) }, { key: "Target", value: name(target) });
      if (concept.type === "AccessRelationship")
        properties.push({
          key: "Access",
          value: ["Write", "Read", "Unspecified", "Read and write"][concept.accessType ?? 0]
        });
      if (concept.type === "InfluenceRelationship" && concept.strength)
        properties.push({ key: "Strength", value: concept.strength });
      if (concept.type === "AssociationRelationship")
        properties.push({ key: "Directed", value: concept.directed ? "Yes" : "No" });
    }
    const rel = scene.edges.find((e) => e.relations.includes(id));
    return {
      id,
      sources: rel?.relations || [],
      name: name(id),
      type: concept.type || "",
      documentation: concept.documentation || concept.description || "",
      properties,
      views,
      incoming,
      outgoing
    };
  }
  function select(id, center = false) {
    focus = id;
    const n = scene.nodes.find((n2) => (n2.elementId || n2.id) === id);
    if (center && n) {
      box = frame(scene);
      magnify(Math.max(1, Math.min(3, scene.w / (n.w * 3))));
      box.x = n.x + (n.w - box.w) / 2;
      box.y = n.y + (n.h - box.h) / 2;
    }
  }
  function open(id, concept = null) {
    const g = engine.computeView(part.model, id);
    const next = arch ? g : engine.layout(g, part.spec);
    next.viewId = id;
    const markup2 = engine.toSVG(next);
    history.push({ scene, svg, box, focus });
    scene = next;
    svg = markup2;
    box = frame(scene);
    select(concept, !!concept);
  }
  function back(index = history.length - 1) {
    if (index < 0 || !history[index]) return;
    ({ scene, svg, box, focus } = history[index]);
    history.length = index;
  }
  function activate(n) {
    if (n?.refViewId) return open(n.refViewId);
    select(n?.elementId || n?.id || null);
  }
  function hit(nx, ny) {
    const x = box.x + nx * box.w, y = box.y + ny * box.h;
    const n = [...scene.nodes].reverse().find((n2) => x >= n2.x && x <= n2.x + n2.w && y >= n2.y && y <= n2.y + n2.h);
    if (n && !n.group) {
      activate(n);
      return;
    }
    const tolerance = Math.max(3, box.w * 4e-3);
    for (const e of scene.edges) {
      if (!e.relations.length) continue;
      for (let i = 1; i < e.points.length; i++) {
        const a = e.points[i - 1], b = e.points[i], dx = b.x - a.x, dy = b.y - a.y;
        const projection = ((x - a.x) * dx + (y - a.y) * dy) / (dx * dx + dy * dy || 1);
        const t = Math.max(0, Math.min(1, projection));
        if (Math.hypot(x - a.x - t * dx, y - a.y - t * dy) <= tolerance) return select(e.relations[0]);
      }
    }
    activate(n);
  }
  function markup() {
    let s = svg.replace(/viewBox="[^"]+"/, 'viewBox="' + [box.x, box.y, box.w, box.h].join(" ") + '"');
    if (focus) {
      for (const edge of scene.edges)
        if (edge.relations.includes(focus)) {
          const d = pathData(edge.points, scene.routing === "spline");
          s = s.replace("</svg>", `<path pointer-events="none" fill="none" stroke="#1463dc" stroke-width="3" d="${d}"/></svg>`);
        }
      for (const n of scene.nodes)
        if ((n.elementId || n.id) === focus)
          s = s.replace(
            "</svg>",
            '<rect pointer-events="none" fill="none" stroke="#1463dc" stroke-width="3" rx="6" x="' + (n.x - 3) + '" y="' + (n.y - 3) + '" width="' + (n.w + 6) + '" height="' + (n.h + 6) + '"/></svg>'
          );
    }
    return s;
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
      box = frame(scene);
    },
    get scene() {
      return scene;
    },
    get focus() {
      return focus;
    },
    get trail() {
      return [...history.map((h) => h.scene.title), scene.title || part.title];
    }
  };
}

// src/main/markdown/index.js
function merge(a, b) {
  const out = { ...a };
  for (const [k, v] of Object.entries(b)) {
    if (["__proto__", "constructor", "prototype"].includes(k)) throw Error("Disallowed key: " + k);
    out[k] = v && typeof v === "object" && !Array.isArray(v) ? merge(out[k], v) : v;
  }
  return out;
}
function frontMatter(input) {
  const m = /^---\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/.exec(input);
  const paths = {};
  if (!m) return { paths, length: 0 };
  let section = "";
  for (const line of m[1].split(/\r?\n/)) {
    if (/^\S/.test(line)) section = /^(c4|architecture|archimate):\s*$/.exec(line)?.[1] || "";
    const pair = /^\s+(model|specification|c4|archimate):\s*(.+?)\s*$/.exec(line);
    if (!section || !pair) continue;
    const [, key, value] = pair;
    paths[key === "model" ? section : key] = value.replace(/^(['"])(.*)\1$/, "$2");
  }
  return { paths, length: m[0].length };
}
function parse(input, mode) {
  const probe = mode === "probe";
  const preview = mode === "preview";
  const { paths, length } = frontMatter(input);
  const parts = [];
  const lines = /^([^\r\n]*)(?:\r?\n|$)/gm;
  lines.lastIndex = length;
  let m;
  while ((m = lines.exec(input)) && m[0]) {
    const match = /^ {0,3}(\x60{3,}|~{3,})\s*(.*)$/.exec(m[1]);
    const saved = /^<!-- (c4(?:-model|-spec)?)\s*$/.exec(m[1]);
    if (!match && !saved) continue;
    const type = (saved?.[1] || match[2]).trim(), start = m.index, body = lines.lastIndex;
    if (probe && ["c4", "archimate"].includes(type)) return true;
    const fenceClose = saved ? null : new RegExp("^ {0,3}" + match[1][0] + "{" + match[1].length + ",}\\s*$");
    let end;
    while ((end = lines.exec(input)) && end[0]) {
      const line2 = end[1];
      const closesBlock = fenceClose ? fenceClose.test(line2) : line2.startsWith("-->") && /^[ \t]*$/.test(line2.slice(3));
      if (closesBlock) break;
    }
    if (probe || !/^(?:c4(?:-model|-spec)?|archimate(?:-model)?)$/.test(type)) {
      if (!end?.[0]) break;
      continue;
    }
    const line = input.slice(0, start).split("\n").length;
    if (!end?.[0]) {
      const error2 = "Unclosed " + type + " block on line " + line;
      if (!preview) throw Error(error2);
      parts.push({ type, start, stop: input.length, line, error: error2 });
      break;
    }
    const raw = input.slice(body, end.index).trim();
    let value, error;
    try {
      value = JSON.parse(raw);
      if (!value || typeof value !== "object" || Array.isArray(value)) throw Error("Expected an object");
    } catch (e) {
      error = "Line " + line + ": " + e.message;
      if (!preview) throw Error(error);
    }
    let stop = end.index + end[1].length;
    if (saved && type === "c4") {
      const image = /^\r?\n!\[[^\n]*\]\([^\n]*\) <!-- c4-svg -->/.exec(input.slice(stop));
      if (image) {
        stop += image[0].length;
        lines.lastIndex = stop + (input.slice(stop).match(/^\r?\n/)?.[0].length || 0);
      }
    }
    parts.push({ type, start, stop, line, value, ...error ? { error } : {} });
  }
  return probe ? false : { paths, parts, length };
}
function createResolver({ importer: importer2, base, read, resolvePath = (file, parent) => new URL(file, parent).href } = {}) {
  const cache = /* @__PURE__ */ new Map();
  return async function resolve(obj, parent = base, stack = [], native = false) {
    const { $include: file, ...local } = obj;
    if (file === void 0) return merge({}, local);
    if (typeof file !== "string" || !file || !parent || !read) throw Error("Invalid inclusion: " + file);
    const url = resolvePath(file, parent);
    if (stack.includes(url)) throw Error("Circular inclusion: " + file);
    if (!cache.has(url))
      cache.set(
        url,
        Promise.resolve().then(() => read(url))
      );
    const isNative = native && /\.(archimate|xml)$/i.test(file);
    if (isNative) {
      const api = await importer2();
      return merge(api.load(await cache.get(url)), local);
    }
    let source;
    try {
      source = JSON.parse(await cache.get(url));
    } catch (e) {
      throw Error(file + ": " + e.message);
    }
    if (!source || typeof source !== "object" || Array.isArray(source)) throw Error("Expected an object: " + file);
    return merge(await resolve(source, url, [...stack, url], native), local);
  };
}
function scanPreview(input) {
  return parse(input, "preview");
}
async function compile(input, { engines, resolveModels = false, preview = false, ...options } = {}) {
  const doc = preview ? scanPreview(input) : parse(input), resolve = createResolver(options);
  const resources = /* @__PURE__ */ new Map();
  function hasResource(key, block) {
    return resources.has(key) || doc.paths[key] || doc.parts.some((part) => part.type === block);
  }
  async function getResource(key, block) {
    if (resources.has(key)) return resources.get(key);
    const list = doc.parts.filter((p) => p.type === block);
    if (list.length > 1) throw Error("Multiple blocks: " + block);
    if (list[0]?.error) throw Error(list[0].error);
    const path = doc.paths[key], local = list[0]?.value || {};
    const native = key === "archimate";
    const source = merge(
      path ? await resolve({ $include: path }, void 0, [], native) : {},
      await resolve(local, void 0, [], native)
    );
    resources.set(key, source);
    return source;
  }
  const names = /* @__PURE__ */ new Set();
  const views = [];
  const issues = [];
  for (const part of doc.parts) {
    if (part.error || !["archimate", "c4"].includes(part.type)) continue;
    try {
      const model = await getResource(part.type, part.type + "-model");
      const spec = part.type === "c4" ? await getResource("specification", "c4-spec") : void 0;
      const view = await resolve(part.value);
      if (view.id) {
        if (names.has(view.id)) throw Error("Duplicate view: " + view.id);
        names.add(view.id);
      }
      const engine = engines[part.type];
      const graph = engine.computeView(model, view);
      const scene = part.type === "c4" ? engine.layout(graph, spec) : graph;
      Object.assign(part, {
        model,
        view,
        spec,
        scene,
        svg: engine.toSVG(scene)
      });
      views.push(part);
    } catch (e) {
      const message = "View on line " + part.line + ": " + e.message;
      if (preview) {
        part.error = message;
        continue;
      }
      if (!resolveModels || part.type !== "c4") throw Error(message);
      issues.push({ id: part.value.id || "ligne " + part.line, severity: "error", message });
    }
  }
  for (const [index, part] of views.entries()) {
    let id = part.view.id;
    if (!id) {
      let suffix = index + 1;
      while (names.has("view-" + suffix)) suffix++;
      id = "view-" + suffix;
      names.add(id);
    }
    part.id = id;
    part.title = part.scene.title || id;
  }
  if (resolveModels) {
    doc.models = {};
    doc.issues = issues;
    for (const type of ["archimate", "c4"]) {
      const block = type + "-model";
      if (hasResource(type, block)) doc.models[type] = await getResource(type, block);
    }
    if (doc.models.c4 && hasResource("specification", "c4-spec"))
      doc.specification = await getResource("specification", "c4-spec");
  }
  return doc;
}
function hasView(input) {
  return parse(input, "probe");
}

// src/main/viewer/web.js
var elem = (tag, text, cls) => {
  const n = document.createElement(tag);
  if (text != null) n.textContent = text;
  if (cls) n.className = cls;
  return n;
};
var scriptBase = typeof document === "undefined" ? "" : document.currentScript?.src;
var nextId = 0;
var importer;
function loadImporter() {
  if (globalThis.ArchiMateImport) return globalThis.ArchiMateImport;
  if (!importer)
    importer = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = new URL("archimate-import.js", scriptBase).href;
      s.onload = () => resolve(globalThis.ArchiMateImport);
      s.onerror = () => {
        importer = null;
        reject(Error("Archi importer unavailable"));
      };
      document.head.append(s);
    });
  return importer;
}
function attach(container, part, engine) {
  const prefix = "aac-" + ++nextId + "-";
  const session = createSession(part, engine);
  const card = elem("section", null, "aac"), nav = elem("nav"), stage = elem("div", null, "aac-stage");
  const board = elem("div", null, "aac-board"), aside = elem("aside"), alert = elem("div", null, "aac-alert");
  stage.append(board, aside);
  card.append(nav, stage, alert);
  container.append(card);
  function action(fn) {
    try {
      fn();
      draw();
    } catch (e) {
      alert.textContent = e.message;
    }
  }
  function button(title, fn, hint = title) {
    const b = elem("button", title);
    b.title = hint;
    b.setAttribute("aria-label", hint);
    b.onclick = () => action(fn);
    return b;
  }
  function paint() {
    const svg = new DOMParser().parseFromString(session.markup(), "image/svg+xml").documentElement;
    if (svg.localName !== "svg") throw Error("Could not read the SVG");
    for (const node of svg.querySelectorAll("linearGradient[id]")) node.id = prefix + node.id;
    for (const node of svg.querySelectorAll('[fill^="url(#"]'))
      node.setAttribute("fill", node.getAttribute("fill").replace("#", "#" + prefix));
    board.replaceChildren(svg);
    for (const g of svg.querySelectorAll('[data-relations] path[fill="none"]')) {
      const hit = g.cloneNode(false);
      hit.setAttribute("stroke", "transparent");
      hit.setAttribute("stroke-width", "10");
      hit.removeAttribute("stroke-dasharray");
      g.before(hit);
    }
    for (const g of svg.querySelectorAll("[data-node]")) {
      const n = session.scene.nodes.find((n2) => n2.id === g.dataset.node);
      g.setAttribute("role", "button");
      g.setAttribute("tabindex", "0");
      g.setAttribute("aria-label", n.title || n.id);
      g.onkeydown = (e) => {
        if (["Enter", " "].includes(e.key)) {
          e.preventDefault();
          action(() => session.activate(n));
        }
      };
    }
  }
  function draw() {
    const trail = session.trail;
    const crumbs = elem("div", null, "aac-crumbs");
    crumbs.append(elem("small", part.type.toUpperCase()));
    trail.forEach(
      (s, i) => crumbs.append(i === trail.length - 1 ? elem("strong", s) : button(s + " \u203A", () => session.back(i)))
    );
    nav.replaceChildren(
      crumbs,
      button("\u2212", () => session.magnify(0.8), "Zoom out"),
      button("+", () => session.magnify(1.25), "Zoom in"),
      button("Fit", session.reset),
      button(document.fullscreenElement === card ? "Exit full screen" : "Full screen", () => {
        const p = document.fullscreenElement === card ? document.exitFullscreen() : card.requestFullscreen();
        p.catch((e) => alert.textContent = e.message);
      })
    );
    paint();
    alert.textContent = (session.scene.issues || []).map((d) => d.id + " \xB7 " + d.message).join("\n");
    aside.replaceChildren();
    const info = session.info();
    aside.hidden = !info;
    if (!info) return;
    aside.append(
      button("Close", () => session.select(null)),
      elem("h3", info.name),
      elem("small", info.type + " \xB7 " + info.id),
      elem("p", info.documentation)
    );
    if (info.sources.length > 1)
      for (const id of info.sources) aside.append(button(id, () => session.select(id)));
    for (const p of info.properties) aside.append(elem("p", p.key + " \xB7 " + p.value));
    for (const [title, items] of [
      ["Incoming", info.incoming],
      ["Outgoing", info.outgoing]
    ]) {
      if (items.length) aside.append(elem("h4", title));
      for (const x of items)
        aside.append(
          button(
            x.type + " \xB7 " + x.name + (x.visible ? "" : " (hors vue)"),
            () => session.select(x.id, true),
            x.type + " \xB7 " + x.name + " \xB7 " + x.relation
          )
        );
    }
    if (info.views.length) aside.append(elem("h4", "Other views"));
    for (const v of info.views) aside.append(button(v.name, () => session.open(v.id, info.id)));
  }
  function locationOf(e) {
    const m = board.firstChild.getScreenCTM().inverse();
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m), b = board.firstChild.viewBox.baseVal;
    return [(p.x - b.x) / b.width, (p.y - b.y) / b.height];
  }
  let drag;
  board.onpointerdown = (e) => {
    if (e.button !== 0) return;
    const edge = e.target.closest("[data-relations], [data-edge]");
    drag = {
      pos: locationOf(e),
      id: e.target.closest("[data-node]")?.dataset.node,
      edge: edge?.dataset.edge,
      relation: edge?.dataset.relations == null ? void 0 : JSON.parse(edge.dataset.relations)[0]
    };
    board.setPointerCapture(e.pointerId);
  };
  board.onpointermove = (e) => {
    if (!drag) return;
    const next = locationOf(e), dx = next[0] - drag.pos[0], dy = next[1] - drag.pos[1];
    if (!drag.moved && Math.abs(dx) + Math.abs(dy) < 5e-3) return;
    drag.moved = true;
    drag.pos = next;
    session.pan(dx, dy);
    paint();
  };
  board.onpointercancel = () => {
    drag = null;
  };
  board.onpointerup = () => {
    const current = drag;
    drag = null;
    if (!current || current.moved) return;
    action(
      () => current.relation || current.edge ? session.select(current.relation ?? session.scene.edges.find((e) => e.id === current.edge)?.relations[0]) : session.activate(session.scene.nodes.find((n) => n.id === current.id))
    );
  };
  board.onwheel = (e) => {
    if (!e.ctrlKey && !e.metaKey) return;
    e.preventDefault();
    session.magnify(e.deltaY < 0 ? 1.12 : 1 / 1.12, ...locationOf(e));
    paint();
  };
  card.onfullscreenchange = draw;
  draw();
  return session;
}
function prose(parent, text) {
  for (const line of text.split(/\r?\n/))
    if (line.trim()) {
      const h = /^(#{1,6})\s+/.exec(line);
      parent.append(elem(h ? "h" + h[1].length : "p", line.slice(h?.[0].length || 0)));
    }
}
async function mount(container, input, options = {}) {
  const base = new URL(options.base || document.baseURI, document.baseURI);
  const engines = options.engines || { c4: globalThis.C4, archimate: globalThis.ArchiMate };
  async function read(url) {
    if (new URL(url).origin !== location.origin) throw Error("External origin is not allowed");
    const response = await fetch(url, { redirect: "error", cache: "no-store" });
    if (!response.ok) throw Error("Could not read: " + url);
    return /\.(archimate|xml)$/i.test(url) ? new Uint8Array(await response.arrayBuffer()) : response.text();
  }
  const doc = await compile(input, {
    base,
    engines,
    read: options.read || read,
    importer: options.importer || loadImporter
  });
  const fragment = document.createDocumentFragment(), append = options.prose || prose;
  let pos = doc.length;
  for (const part of doc.parts) {
    append(fragment, input.slice(pos, part.start));
    if (part.scene) attach(fragment, part, engines[part.type]);
    pos = part.stop;
  }
  append(fragment, input.slice(pos));
  container.replaceChildren(fragment);
  return doc;
}
async function watch(container, url, options = {}) {
  const base = new URL(url, document.baseURI);
  const cache = /* @__PURE__ */ new Map();
  let timer, stopped = false;
  async function refresh() {
    try {
      let changed = false;
      const next = /* @__PURE__ */ new Map();
      async function fetchFile(path) {
        if (new URL(path).origin !== location.origin) throw Error("External origin is not allowed");
        const r = await fetch(path, { cache: "no-store", redirect: "error" });
        if (!r.ok) throw Error(path + " \xB7 " + r.status);
        const bytes = new Uint8Array(await r.arrayBuffer()), old = cache.get(path);
        if (!old || old.length !== bytes.length || bytes.some((v, i) => old[i] !== v)) changed = true;
        next.set(path, bytes);
        return bytes;
      }
      const source = await fetchFile(base.href);
      if (!changed) {
        for (const path of cache.keys()) if (path !== base.href) await fetchFile(path);
      }
      if (changed && !stopped) {
        const used = /* @__PURE__ */ new Set([base.href]), temp = elem("div");
        const doc = await mount(temp, new TextDecoder().decode(source), {
          ...options,
          base,
          read: async (path) => {
            used.add(path);
            const bytes = next.get(path) || await fetchFile(path);
            return /\.(archimate|xml)$/i.test(path) ? bytes : new TextDecoder().decode(bytes);
          }
        });
        if (!stopped) {
          container.replaceChildren(...temp.childNodes);
          cache.clear();
          for (const path of used) cache.set(path, next.get(path));
          options.onLoad?.(doc);
        }
      }
      if (!stopped) options.onError?.(null);
    } catch (e) {
      if (!stopped) {
        if (options.onError) options.onError(e);
        else {
          stopped = true;
          throw e;
        }
      }
    } finally {
      if (!stopped) timer = setTimeout(refresh, options.interval || 3e3);
    }
  }
  await refresh();
  return () => {
    stopped = true;
    clearTimeout(timer);
  };
}

return module.exports})
