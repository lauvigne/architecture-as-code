const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs'),
  vm = require('node:vm')
const { tmpdir } = require('node:os')
const { join } = require('node:path')
const { spawnSync } = require('node:child_process')
const { DOMParser } = require('@xmldom/xmldom')
const { zipSync } = require('fflate')
const A = require('../../target/dist/archimate-renderer')
const C = require('../../target/dist/c4-renderer')
const I = require('../../target/dist/archimate-import')
const M = require('../../target/dist/architecture-markdown')
const bytes = fs.readFileSync('docs/examples/archimate/Archisurance.archimate')
const model = I.load(bytes)
const small = require('../../docs/examples/archimate/services.json')
const svg = (s) => {
  assert.doesNotMatch(s, /NaN|undefined|Infinity|<foreignObject|<script/)
  assert.equal(
    new DOMParser({ onError: (_, msg) => assert.fail(msg) }).parseFromString(s, 'image/svg+xml')
      .documentElement.localName,
    'svg',
  )
}

test('All twelve C4 reference diagrams match', () => {
  const bank = require('../../docs/examples/c4/bigbank.json')
  for (const v of ['components', 'containers', 'context'])
    for (const direction of ['TB', 'LR'])
      for (const routing of ['spline', 'ortho']) {
        const path = 'src/test/compat/c4/examples/svg/' + [v, direction, routing].join('-') + '.svg'
        assert.equal(
          C.render(bank, { ...bank.views[v], direction, routing }) + '\n',
          fs.readFileSync(path, 'utf8'),
        )
      }
})
test('Catalog and standard and alternative figures', () => {
  assert.deepEqual(
    [Object.keys(A.catalog.elements).length, A.catalog.relationships.length, A.catalog.viewpoints.length],
    [61, 11, 25],
  )
  for (const figureType of [0, 1])
    for (const type of Object.keys(A.catalog.elements)) {
      svg(
        A.render({
          elements: [{ id: 'one', type, name: type, figureType, junctionType: figureType ? 'and' : 'or' }],
        }),
      )
    }
  for (const type of A.catalog.relationships)
    svg(A.render({ ...small, relationships: [{ id: 'x', from: 'app', to: 'data', type }] }))
})
test('Fidelity of all 17 views and immutable layout recomputation', () => {
  const original = JSON.stringify(model)
  assert.equal(Object.keys(model.views).length, 17)
  assert.deepEqual(A.validate(model), [])
  for (const v of Object.values(model.views)) {
    const g = A.computeView(model, v.id),
      re = A.computeView(model, { view: v.id, layout: 'auto' })
    svg(A.toSVG(g))
    svg(A.toSVG(re))
    for (const key of ['nodes', 'edges'])
      assert.deepEqual(g[key].map((n) => n.id).sort(), re[key].map((n) => n.id).sort())
    for (const n of g.nodes) {
      const b = model.nodes[n.id].bounds
      const p = model.nodes[n.parent] ? g.nodes.find((x) => x.id === n.parent) : null
      assert.deepEqual([n.x, n.y, n.w, n.h], [b.x + (p?.x || 0), b.y + (p?.y || 0), b.width, b.height])
    }
  }
  const g = A.computeView(model, 'Layered View')
  assert.equal(g.nodes.filter((n) => n.nodeType === 'group').length, 7)
  assert.equal(g.nodes.length, 37)
  assert.equal(g.edges.length, 28)
  const f = A.computeView(model, 'Business Function View')
  assert.equal(f.edges.length, 19)
  assert.equal(f.edges.flatMap((e) => e.bendpoints).length, 18)
  assert.deepEqual(f.edges.find((e) => e.bendpoints.length).points[1], { x: 349, y: 217 })
  assert.equal(JSON.stringify(model), original)
})
test('Viewpoint filtering and validation warnings', () => {
  const view = { viewpoint: 'application_structure', include: ['type:ApplicationService'] }
  assert.equal(A.computeView(small, view).nodes.length, 0)
  const g = A.computeView(small, { ...view, viewpointMode: 'validate' })
  assert.equal(g.nodes.length, 1)
  assert.equal(g.issues.at(-1).severity, 'warning')
  assert.equal(A.computeView(small, { ...view, viewpoint: 'application_cooperation' }).nodes.length, 1)
  assert.equal(A.computeView(small, { include: ['layer:application'], exclude: ['api'] }).nodes.length, 2)
})
test('ArchiMate views hide redundant structural relationships', () => {
  const input = {
    elements: [
      { id: 'parent', type: 'Capability' },
      { id: 'agregat', type: 'Capability', parent: 'parent' },
      { id: 'partie', type: 'Capability', parent: 'parent' },
      { id: 'autre', type: 'Capability' },
    ],
    relationships: [
      { id: 'agregation', from: 'parent', to: 'agregat', type: 'Aggregation' },
      { id: 'composition', from: 'parent', to: 'partie', type: 'Composition' },
      { id: 'association', from: 'parent', to: 'partie', type: 'Association' },
      { id: 'externe', from: 'parent', to: 'autre', type: 'Aggregation' },
    ],
    views: { generee: {}, native: {}, detail: { view: 'native', showNestedRelationships: true } },
    nodes: [
      { id: 'p', elementId: 'parent', bounds: { x: 0, y: 0, width: 400, height: 200 } },
      { id: 'a', elementId: 'agregat', parentId: 'p', bounds: { x: 20, y: 40, width: 120, height: 55 } },
      { id: 'b', elementId: 'partie', parentId: 'p', bounds: { x: 160, y: 40, width: 120, height: 55 } },
      { id: 'c', elementId: 'autre', bounds: { x: 450, y: 0, width: 120, height: 55 } },
      { id: 'd', elementId: 'agregat', bounds: { x: 450, y: 100, width: 120, height: 55 } },
    ].map((n) => ({ ...n, viewId: 'native' })),
    connections: [
      ['a-interne', 'agregation', 'a'],
      ['a-externe', 'agregation', 'd'],
      ['b-interne', 'composition', 'b'],
      ['association-native', 'association', 'b'],
      ['externe-native', 'externe', 'c'],
    ].map(([id, relationshipId, targetId]) => ({ id, relationshipId, sourceId: 'p', targetId, viewId: 'native' })),
  }
  const ids = (scene) => scene.edges.map((e) => e.id).sort()
  assert.deepEqual(A.validate(input), [])
  const generated = A.computeView(input, 'generee')
  assert.deepEqual(ids(generated), ['association', 'externe'])
  assert.equal(generated.nodes.find((n) => n.id === 'agregat').parent, 'parent')
  assert.equal(A.computeView(input, { view: 'generee', showNestedRelationships: true }).edges.length, 4)
  for (const layout of ['native', 'auto']) {
    const scene = A.computeView(input, { view: 'native', layout })
    assert.deepEqual(ids(scene), ['a-externe', 'association-native', 'externe-native'])
    assert.deepEqual(scene.issues, [])
    assert.equal(scene.nodes.length, 5)
    const markup = A.toSVG(scene)
    assert.doesNotMatch(markup, /data-edge="(?:a|b)-interne"/)
    assert.match(markup, /data-edge="a-externe"/)
    assert.equal(A.computeView(input, { view: 'detail', layout }).edges.length, 5)
  }
  input.relationships.push({ id: 'reference', from: 'composition', to: 'autre', type: 'Association' })
  assert.deepEqual(ids(A.computeView(input, 'generee')), ['association', 'composition', 'externe', 'reference'])
})
test('Compatible aggregation, expansion, and relationships used as endpoints', () => {
  const r = small.relationships.at(-1)
  const input = { ...small, relationships: [r, { ...r, id: 'twin' }, { ...r, id: 'write', accessType: 1 }] }
  assert.deepEqual(A.computeView(input).edges[0].relations, [r.id, 'twin'])
  assert.equal(A.computeView(input, { aggregate: false }).edges.length, 3)
  input.relationships.push({ id: 'ref', from: r.id, to: 'client', type: 'Association' })
  const g = A.computeView(input)
  assert.equal(g.edges.length, 4)
  assert.ok(g.edges.find((e) => e.id === 'ref').points.length >= 2)
  svg(A.toSVG(g))
  for (const [type, attr] of [
    ['Association', 'directed'],
    ['Influence', 'strength'],
  ]) {
    const a = { ...r, type }
    assert.equal(
      A.computeView({
        ...small,
        relationships: [a, { ...a, id: 'b', [attr]: type === 'Association' ? true : '+' }],
      }).edges.length,
      2,
    )
  }
})
test('XML and ZIP with embedded TIFF, rejected DTDs and incomplete archives', () => {
  const tif = new Uint8Array(require('utif').encodeImage(new Uint8Array([0, 255, 0, 255]), 1, 1))
  const data = I.load(zipSync({ 'model.xml': bytes, 'images/test.tiff': tif }))
  const url = data.assets['images/test.tiff'].url
  const png = require('pngjs').PNG.sync.read(Buffer.from(url.split(',')[1], 'base64'))
  assert.deepEqual([...png.data], [0, 255, 0, 255])
  data.nodes['4114'].imagePath = 'images/test.tiff'
  assert.ok(A.render(data, 'Layered View').includes(url))
  assert.throws(() => I.load('<!DOCTYPE model><model/>'), /DTD/)
  assert.throws(() => I.load(zipSync({})), /model.xml/)
})
test('Tolerant rendering, strict validation, and junctions', () => {
  const input = {
    elements: [
      ...small.elements,
      { id: 'j', type: 'Junction' },
      { id: 'j', type: 'Goal' },
      { id: 'odd', type: 'Custom', name: '<script>' },
    ],
    relationships: [
      { id: 'a', from: 'app', to: 'j', type: 'Serving' },
      { id: 'b', from: 'j', to: 'data', type: 'Access' },
      { id: 'c', from: 'j', to: 'missing', type: 'Association' },
    ],
  }
  const errors = A.validate(input)
  for (const id of ['j', 'odd', 'a', 'b', 'c'])
    assert.ok(errors.some((e) => e.id === id && e.severity === 'error'))
  svg(A.render(input))
})
test('Distinct occurrences, note, legend, expression, gradient, and diagram connection', () => {
  const m = I.load(fs.readFileSync('src/test/resources/legend.archimate'))
  for (const layout of ['native', 'auto']) {
    const g = A.computeView(m, { view: 'v', layout })
    assert.equal(g.nodes.filter((n) => n.elementId === 'a').length, 2)
    assert.equal(g.edges.length, 1)
    const data = A.toSVG(g)
    svg(data)
    for (const s of [
      'Acteur Équipe',
      'À confirmer',
      'data-native-legend',
      'data-legend-element-glyph',
      'linearGradient',
      '#334455',
    ])
      assert.ok(data.includes(s), s)
  }
})
test('SVG preserves Archi label positions', () => {
  const m = I.load(`
<archimate:model xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:archimate="http://www.archimatetool.com/archimate" id="modele">
  <folder id="strategie" type="strategy">
    <element xsi:type="archimate:Capability" id="capacite" name="Capacité"/>
  </folder>
  <folder id="vues" type="diagrams">
    <element xsi:type="archimate:ArchimateDiagramModel" id="vue">
      <child xsi:type="archimate:DiagramObject" id="milieu" archimateElement="capacite" textPosition="1">
        <bounds width="220" height="160"/>
        <child xsi:type="archimate:DiagramObject" id="defaut" archimateElement="capacite">
          <bounds x="20" y="35" width="160" height="70"/>
        </child>
      </child>
      <child xsi:type="archimate:DiagramObject" id="haut" archimateElement="capacite" textPosition="0" textAlignment="1">
        <bounds x="240" width="160" height="70"/>
      </child>
      <child xsi:type="archimate:DiagramObject" id="bas" archimateElement="capacite" textPosition="2" textAlignment="4">
        <bounds x="420" width="160" height="70"/>
      </child>
    </element>
  </folder>
</archimate:model>`.trim())
  for (const layout of ['native', 'auto']) {
    const scene = A.computeView(m, { view: 'vue', layout })
    const document = new DOMParser().parseFromString(A.toSVG(scene), 'image/svg+xml')
    const groups = Array.from(document.getElementsByTagName('g'))
    function renderedLabel(id) {
      return groups.find((g) => g.getAttribute('data-node') === id).getElementsByTagName('text')[0]
    }
    const baseline = (id) => Number(renderedLabel(id).getAttribute('y'))
    const height = (id) => scene.nodes.find((n) => n.id === id).h
    assert.equal(baseline('defaut'), baseline('haut'))
    assert.ok(baseline('haut') < height('haut') / 3)
    assert.ok(Math.abs(baseline('milieu') - height('milieu') / 2) < 10)
    assert.ok(baseline('bas') > (2 * height('bas')) / 3)
    assert.equal(renderedLabel('defaut').getAttribute('text-anchor'), 'middle')
    assert.equal(renderedLabel('haut').getAttribute('text-anchor'), 'start')
    assert.equal(renderedLabel('bas').getAttribute('text-anchor'), 'end')
  }
})
test('Labels use the figure width and expression line breaks', () => {
  const model = {
    elements: [{ id: 'capacite', type: 'Capability', name: 'Orchestrer les exécutions' }],
    views: { vue: {} },
    nodes: [
      { id: 'etroit', width: 162 },
      { id: 'large', width: 250 },
      { id: 'expression', width: 162, labelExpression: String.raw`Orchestrer\nles exécutions` },
      { id: 'court', width: 162, labelExpression: 'Prioriser le travail' },
    ].map(({ width, ...n }, i) => ({
      ...n,
      viewId: 'vue',
      elementId: 'capacite',
      textPosition: 0,
      bounds: { x: 0, y: i * 80, width, height: 68 },
    })),
  }
  const document = new DOMParser().parseFromString(A.render(model, 'vue'), 'image/svg+xml')
  const groups = Array.from(document.getElementsByTagName('g'))
  function lines(id) {
    const node = groups.find((g) => g.getAttribute('data-node') === id)
    return Array.from(node.getElementsByTagName('text'), (line) => line.textContent)
  }
  assert.deepEqual(lines('etroit'), ['Orchestrer les', 'exécutions'])
  assert.deepEqual(lines('large'), ['Orchestrer les exécutions'])
  assert.deepEqual(lines('expression'), ['Orchestrer', 'les exécutions'])
  assert.deepEqual(lines('court'), ['Prioriser le travail'])
})
test('Legacy entry point stays synchronized', () => {
  assert.equal(
    fs.readFileSync('src/test/compat/c4/c4-renderer.js', 'utf8'),
    fs.readFileSync('target/dist/c4-renderer.js', 'utf8'),
  )
})
test('Standalone Markdown, relative inclusions, and cycles', async () => {
  const source =
    '~~~archimate-model\n' + JSON.stringify(small) + '\n~~~\n~~~archimate\n{"$include":"views/one.json"}\n~~~'
  const opts = {
    base: 'https://test.local/index.md',
    engines: { archimate: A },
    read: (path) => (path.endsWith('/views/one.json') ? '{"$include":"two.json"}' : '{"view":"services"}'),
  }
  const doc = await M.compile(source, opts)
  assert.equal(doc.parts[1].scene.nodes.length, 6)
  await assert.rejects(M.compile(source, { ...opts, read: () => '{"$include":"one.json"}' }), /Circular inclusion/)
})

test('Both Markdown adapters recognize the saved C4 block delimiter', async () => {
  const legacy = require('./compat/c4/c4-markdown')
  for (const newline of ['\n', '\r\n']) {
    const source = ['<!-- c4-model', '{"nodes":[]}', '--> \t', '# Prose'].join(newline)
    for (const doc of [M.scanPreview(source), await legacy.compile(source)]) {
      const [part] = doc.parts
      assert.deepEqual(part.value, { nodes: [] })
      assert.equal(source.slice(part.stop), newline + '# Prose')
    }

    const missingDelimiter = ['<!-- c4-model', '{}', '--> extra'].join(newline)
    assert.match(M.scanPreview(missingDelimiter).parts[0].error, /Unclosed c4-model/)
    await assert.rejects(legacy.compile(missingDelimiter), /Unclosed c4-model/)
  }
})

test('A JSON model can add computed views to a native Archi file', async () => {
  const source = `---
archimate:
  model: definitions/vues.json
---
~~~archimate
{"view":"Layered View"}
~~~
~~~archimate
{"view":"services-dynamiques"}
~~~`
  const files = {
    'https://test.local/definitions/vues.json': JSON.stringify({
      $include: '../native/modele.archimate',
      views: { 'services-dynamiques': { include: ['type:ApplicationService'] } },
    }),
    'https://test.local/native/modele.archimate': bytes,
  }
  const doc = await M.compile(source, {
    base: 'https://test.local/index.md',
    engines: { archimate: A },
    importer: () => I,
    read: (path) => {
      assert.ok(Object.hasOwn(files, path), path)
      return files[path]
    },
  })
  const [fixed, dynamic] = doc.parts.map((part) => part.scene)
  assert.equal(fixed.routing, 'native')
  assert.equal(fixed.nodes.length, 37)
  assert.ok(dynamic.nodes.length > 0)
  assert.ok(dynamic.nodes.every((node) => node.elementType === 'ApplicationService'))
})

test('UMD runs without a loader or network in a VM', () => {
  const ctx = vm.createContext({})
  for (const name of ['archimate-renderer', 'c4-renderer', 'architecture-markdown', 'archimate-import'])
    vm.runInContext(fs.readFileSync('target/dist/' + name + '.js', 'utf8'), ctx)
  assert.equal(typeof ctx.C4.render, 'function')
  assert.equal(typeof ctx.ArchitectureMarkdown.mount, 'function')
  svg(ctx.ArchiMate.render(ctx.ArchiMateImport.load(bytes), 'Application Cooperation View'))
})

test('References, selection, off-view relationships, and local history', () => {
  const scene = A.computeView(model, 'Archimate View')
  assert.equal(scene.nodes.filter((n) => n.refViewId).length, 12)
  const part = { type: 'archimate', model, scene, svg: A.toSVG(scene) }
  const a = M.createSession(part, A),
    b = M.createSession(part, A)
  a.activate(scene.nodes.find((n) => n.refViewId === '4056'))
  a.select('1407')
  a.magnify(2)
  a.pan(0.25, 0.1)
  const before = a.markup()
  assert.equal(a.info().incoming[0].name, 'CRM System')
  assert.deepEqual(Object.fromEntries(a.info().outgoing.map((l) => [l.name, l.visible])), {
    'Policy Data Management': true,
    'Create Contract': false,
  })
  a.open(a.info().views[0].id, '1407')
  assert.equal(a.scene.title, 'Business Cooperation View')
  assert.equal(a.info().id, '1407')
  a.back()
  assert.equal(a.markup(), before)
  assert.equal(b.markup(), part.svg)
})

test('Markdown reserves declared view IDs before numbering other views', async () => {
  const modelBlock = '~~~c4-model\n{"nodes":[{"id":"alice","type":"person"}]}\n~~~\n'
  const block = (id) => '~~~c4\n' + JSON.stringify({ id }) + '\n~~~\n'
  const options = { engines: { c4: C } }
  const doc = await M.compile(modelBlock + block() + block('view-1') + block('view-3') + block(), options)
  assert.deepEqual(doc.parts.filter((part) => part.scene).map((part) => part.id), [
    'view-2', 'view-1', 'view-3', 'view-4',
  ])
  await assert.rejects(M.compile(modelBlock + block('view-2') + block('view-2'), options),
    /Duplicate view: view-2/)
})

test('C4 explorer skips an invalid declared view', async () => {
  const doc = await M.compile(`~~~c4-model
{"nodes":[{"id":"alice","type":"person"}],"views":{"invalide":{"include":["absent"]},"contexte":{"include":["alice"]}}}
~~~
~~~c4
{"include":["alice"]}
~~~`, { engines: { c4: C } })
  const session = M.createSession(doc.parts.find((part) => part.scene), C)
  session.select('alice')
  assert.deepEqual(session.info().views, [{ id: 'contexte', name: 'contexte' }])
})

test('Viewer highlights the selected route in both notations', async () => {
  const source = `~~~c4-model
{"nodes":[{"id":"a","type":"person"},{"id":"b","type":"system"}],"edges":[{"id":"r","from":"a","to":"b"}]}
~~~
~~~archimate-model
{"elements":[{"id":"a","type":"BusinessActor"},{"id":"b","type":"BusinessActor"}],"relationships":[{"id":"r","type":"Association","from":"a","to":"b"}]}
~~~
~~~c4
{}
~~~
~~~archimate
{}
~~~`
  const engines = { c4: C, archimate: A }
  const doc = await M.compile(source, { engines })
  for (const part of doc.parts.filter((part) => part.scene)) {
    const session = M.createSession(part, engines[part.type])
    const before = session.markup()
    session.select('r')
    const parse = (s) => new DOMParser().parseFromString(s, 'image/svg+xml')
    const paths = Array.from(parse(session.markup()).getElementsByTagName('path'))
    const highlight = paths.pop()
    assert.equal(highlight.getAttribute('pointer-events'), 'none')
    assert.equal(highlight.getAttribute('stroke'), '#1463dc')
    assert.equal(highlight.getAttribute('d'), paths.find((path) => path.getAttribute('fill') === 'none').getAttribute('d'))
    session.select(null)
    assert.equal(session.markup(), before)
  }
})

function validateFile(file) {
  return spawnSync(process.execPath, ['target/dist/architecture-cli.js', 'validate', file, '--json'], {
    encoding: 'utf8',
  })
}

test('CLI displays help and distinguishes usage errors', () => {
  const run = (...args) => spawnSync(process.execPath, ['target/dist/architecture-cli.js', ...args], { encoding: 'utf8' })
  for (const flag of ['--help', '-h']) {
    const help = run(flag)
    assert.equal(help.status, 0)
    assert.match(help.stdout, /^Usage: /)
    assert.equal(help.stderr, '')
  }
  const error = run()
  assert.equal(error.status, 1)
  assert.match(error.stderr, /^error Usage: /)
})

function validateMarkdown(t, source) {
  const directory = fs.mkdtempSync(join(tmpdir(), 'architecture-validation-'))
  t.after(() => fs.rmSync(directory, { recursive: true, force: true }))
  const file = join(directory, 'modele.md')
  fs.writeFileSync(file, source)
  return validateFile(file)
}

test('CLI JSON diagnostics, mixed Markdown, and exit status', () => {
  for (const path of [
    'mixed/architecture.md',
    'archimate/services.md',
    'archimate/Archisurance.archimate',
    'c4/bigbank.json',
  ]) {
    const result = validateFile('docs/examples/' + path)
    assert.equal(result.status, 0, result.stdout)
  }
  const warning = validateFile('src/test/resources/warning.json')
  assert.equal(warning.status, 0)
  assert.equal(JSON.parse(warning.stdout)[0].severity, 'warning')
  const error = validateFile('src/test/resources/error.json')
  assert.equal(error.status, 1)
  assert.equal(JSON.parse(error.stdout)[0].severity, 'error')
})

test('CLI rejects an unknown ArchiMate type in Markdown without views', (t) => {
  const result = validateMarkdown(t, `~~~archimate-model
{"elements":[{"id":"acteur","type":"TypeInconnu"}]}
~~~`)
  assert.equal(result.status, 1, result.stdout)
  const [issue] = JSON.parse(result.stdout)
  assert.equal(issue.severity, 'error')
  assert.equal(issue.id, 'acteur')
  assert.match(issue.message, /Unknown type: TypeInconnu/)
})

test('CLI reports a missing C4 model file in Markdown without views', (t) => {
  const result = validateMarkdown(t, `---
c4:
  model: modele-absent.json
---
# Modèle de référence
`)
  assert.equal(result.status, 1, result.stdout)
  const [issue] = JSON.parse(result.stdout)
  assert.equal(issue.severity, 'error')
  assert.match(issue.message, /modele-absent\.json.*ENOENT/)
})

test('CLI validates C4 views declared in JSON and from Markdown', (t) => {
  const directory = fs.mkdtempSync(join(tmpdir(), 'architecture-vues-'))
  t.after(() => fs.rmSync(directory, { recursive: true, force: true }))
  const file = join(directory, 'modele.json')
  const source = JSON.stringify({
    nodes: [{ id: 'alice', type: 'person' }],
    views: { invalide: { include: ['absent'] } },
  })
  fs.writeFileSync(file, source)
  const block = '~~~c4-model\n' + source + '\n~~~\n'
  for (const result of [validateFile(file), validateMarkdown(t, block),
    validateMarkdown(t, block + '~~~c4\n{"include":["alice"]}\n~~~')]) {
    assert.equal(result.status, 1, result.stdout)
    assert.match(JSON.parse(result.stdout)[0].message, /Unknown selector: absent/)
  }
})

test('CLI collects C4 diagnostics and identifies the affected objects', (t) => {
  const result = validateMarkdown(t, `~~~c4-model
{"nodes":[{"id":"a","type":"inconnu","parent":"absent"},{"id":"b","type":"person"}],"edges":[{"id":"lien","from":"a","to":"introuvable"}]}
~~~`)
  assert.equal(result.status, 1, result.stdout)
  assert.deepEqual(JSON.parse(result.stdout), [
    { id: 'a', severity: 'error', message: 'Missing parent: absent (a)' },
    { id: 'lien', severity: 'error', message: 'Missing reference: introuvable (lien)' },
    { id: 'a', severity: 'warning', message: 'Unknown type: inconnu' },
  ])
  const custom = validateMarkdown(t, `~~~c4-model
{"nodes":[{"id":"a","type":"personnalise"},{"id":"b","type":"inconnu"}]}
~~~
~~~c4-spec
{"types":{"personnalise":{"label":"Personnalisé"}}}
~~~`)
  assert.equal(custom.status, 0, custom.stdout)
  assert.deepEqual(JSON.parse(custom.stdout), [{ id: 'b', severity: 'warning', message: 'Unknown type: inconnu' }])
  const views = validateMarkdown(t, `~~~c4-model
{"nodes":[{"id":"a","type":"person"}],"views":{"troisieme":{"include":["absent"]}}}
~~~
~~~c4
{"id":"premiere","include":["autre"]}
~~~
~~~c4
{"id":"deuxieme","routing":"inconnu"}
~~~`)
  assert.equal(views.status, 1, views.stdout)
  assert.deepEqual(JSON.parse(views.stdout).map(({ id }) => id), ['premiere', 'deuxieme', 'troisieme'])
})

test('CLI validates and renders an included C4 model', (t) => {
  const directory = fs.mkdtempSync(join(tmpdir(), 'architecture-inclusion-'))
  t.after(() => fs.rmSync(directory, { recursive: true, force: true }))
  const base = { nodes: [{ id: 'alice', type: 'person', label: 'Alice' }] }
  const view = { include: ['alice'] }
  const file = join(directory, 'vues.json')
  fs.writeFileSync(join(directory, 'modele.json'), JSON.stringify(base))
  fs.writeFileSync(file, JSON.stringify({ $include: 'modele.json', views: { contexte: view } }))

  const validation = validateFile(file)
  const render = spawnSync(process.execPath, ['target/dist/architecture-cli.js', 'render', file, 'contexte'], {
    encoding: 'utf8',
  })
  assert.equal(validation.status, 0, validation.stdout)
  assert.deepEqual(JSON.parse(validation.stdout), [])
  assert.equal(render.status, 0, render.stderr)
  assert.equal(render.stdout.trimEnd(), C.render(base, view))
})

test('CLI Open Exchange preserves concepts and creates connected occurrences', () => {
  const result = spawnSync(process.execPath, [
    'target/dist/architecture-cli.js', 'export-open-exchange', 'docs/examples/archimate/services.json',
  ], { encoding: 'utf8' })
  assert.equal(result.status, 0, result.stderr)
  const root = new DOMParser({ onError: (_, message) => assert.fail(message) })
    .parseFromString(result.stdout, 'application/xml').documentElement
  const find = (tag) => Array.from(root.getElementsByTagName(tag))
  assert.equal(root.namespaceURI, 'http://www.opengroup.org/xsd/archimate/3.0/')
  assert.equal(find('element').length, small.elements.length)
  assert.equal(find('relationship').length, small.relationships.length)
  assert.equal(find('view')[0].getAttribute('identifier'), 'services')
  const nodes = new Map(find('node').map((node) => [node.getAttribute('identifier'), node]))
  assert.equal(nodes.size, small.elements.length)
  const relationships = new Map(small.relationships.map((r) => [r.id, r]))
  for (const connection of find('connection')) {
    const relation = relationships.get(connection.getAttribute('relationshipRef'))
    assert.equal(nodes.get(connection.getAttribute('source')).getAttribute('elementRef'), relation.from)
    assert.equal(nodes.get(connection.getAttribute('target')).getAttribute('elementRef'), relation.to)
  }
  assert.equal(find('connection').length, relationships.size)
})

test('native ArchiMate recovery reserves IDs declared later in the file', () => {
  const native = I.load(`
<archimate:model xmlns:archimate="http://www.archimatetool.com/archimate" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
  <folder id="folder">
    <element xsi:type="archimate:Capability" id="capability" name="First"/>
    <element xsi:type="archimate:Capability" id="capability" name="Duplicate"/>
    <element xsi:type="archimate:Capability" id="capability-duplicate-1" name="Explicit"/>
    <element xsi:type="archimate:Capability" id="_auto1" name="Explicit fallback-shaped ID"/>
    <element xsi:type="archimate:Capability" name="Missing ID"/>
  </folder>
</archimate:model>`.trim())
  assert.deepEqual(A.validate(native), [
    { severity: 'error', id: 'capability', message: 'Duplicate identifier' },
  ])
  assert.deepEqual(Object.values(native.elements).map(({ name }) => name), [
    'First', 'Duplicate', 'Explicit', 'Explicit fallback-shaped ID', 'Missing ID',
  ])
  assert.equal(native.elements.capability.name, 'First')
  assert.equal(native.elements['capability-duplicate-1'].name, 'Explicit')
  assert.equal(native.elements._auto1.name, 'Explicit fallback-shaped ID')
  assert.equal(new Set([native.info.id, ...Object.keys(native.elements)]).size, 6)
})

test('CLI validates duplicate ArchiMate IDs and exports unique IDs for distinct JSON IDs', (t) => {
  const directory = fs.mkdtempSync(join(tmpdir(), 'archimate-identifiers-'))
  t.after(() => fs.rmSync(directory, { recursive: true, force: true }))
  const file = join(directory, 'model.json')
  const exportModel = () => spawnSync(process.execPath, [
    'target/dist/architecture-cli.js', 'export-open-exchange', file,
  ], { encoding: 'utf8' })
  const elements = [
    { id: 'Policy enrollment', type: 'ApplicationService' },
    { id: 'id', type: 'ApplicationService' },
    { id: 'id-2', type: 'ApplicationService' },
  ]
  const relationships = [{ id: 'link', type: 'Association', from: 'Policy enrollment', to: 'id' }]
  fs.writeFileSync(file, JSON.stringify({ elements, relationships, views: { id: {} } }))
  const invalid = validateFile(file)
  assert.equal(invalid.status, 1, invalid.stdout)
  assert.deepEqual(JSON.parse(invalid.stdout), [
    { severity: 'error', id: 'id', message: 'Duplicate identifier in views (first declared in elements)' },
  ])
  const rejected = exportModel()
  assert.equal(rejected.status, 1, rejected.stderr)
  assert.equal(rejected.stdout, '')
  assert.match(rejected.stderr, /Duplicate identifier in views/)

  fs.writeFileSync(file, JSON.stringify({ elements, relationships, views: { overview: {} } }))
  const valid = validateFile(file)
  assert.equal(valid.status, 0, valid.stdout)
  assert.deepEqual(JSON.parse(valid.stdout), [])
  const exported = exportModel()
  assert.equal(exported.status, 0, exported.stderr)
  const doc = new DOMParser({ onError: (_, message) => assert.fail(message) })
    .parseFromString(exported.stdout, 'application/xml')
  const ids = Array.from(doc.getElementsByTagName('*'), (el) => el.getAttribute('identifier')).filter(Boolean)
  assert.equal(new Set(ids).size, ids.length)
  const elementIds = Array.from(doc.getElementsByTagName('element'), (el) => el.getAttribute('identifier'))
  assert.deepEqual(elementIds, ['id-3', 'id', 'id-2'])
  const relation = doc.getElementsByTagName('relationship')[0]
  assert.equal(relation.getAttribute('source'), elementIds[0])
  assert.equal(relation.getAttribute('target'), elementIds[1])
})
