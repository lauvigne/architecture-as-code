const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')
const examples = path.join(__dirname, 'compat/c4/examples')
const read = (file) => fs.readFileSync(path.join(examples, file), 'utf8')

function signal() {
  const listeners = new Set()
  return {
    Connect(fn) {
      listeners.add(fn)
      return { Disconnect: () => listeners.delete(fn) }
    },
    Fire(...args) {
      for (const fn of listeners) fn(...args)
    },
  }
}

// Exécuter le paquet assemblé sans DOM, URL, accès disque ou service réseau dans la VM.
function host(t) {
  const dir = path.resolve(__dirname, '../../target/extensions/architecture-preview')
  const files = new Map(
    [
      'standalone.md',
      'shared-model.md',
      'shared-views.md',
      'bigbank.json',
      'context.json',
      '../specifications/c4.json',
    ].map((f) => [path.posix.normalize('examples/' + f), read(f)]),
  )
  const watches = new Map(),
    images = new Set(),
    timers = new Set()
  const api = { files, watches, images, tabs: [], selected: '', viewer: null }
  const Workspace = {
    ReadBytesAsync: async (file) => files.get(file),
    Relative: (file, root) => (path.isAbsolute(file) ? path.relative(root, file) : file),
    ReadFileAsync: async (file) => (files.has(file) ? { text: files.get(file) } : { error: 'Absent' }),
    WatchPath(file) {
      const Changed = signal()
      watches.set(file, Changed)
      return {
        Changed,
        Close() {
          watches.delete(file)
        },
      }
    },
  }
  const Images = {
    FromSvg(svg) {
      const image = { svg }
      images.add(image)
      return image
    },
    Release(image) {
      assert.ok(images.delete(image))
    },
  }
  const services = {
    Dialog: { Open: (id) => (api.open = id), Close: () => (api.open = null) },
    Workspace,
    Images,
    Sessions: { Routed: () => ({ id: '1', serverId: 'local', directory: '/project' }) },
    Layout: {
      SideWidth: () => 900,
      StoredPanels: () => api.tabs,
      PanelState: (tab) => (api.visible.includes(tab) ? 'visible' : 'listed'),
    },
  }
  const editor = {
    Changed: signal(),
    Text: () => editor.value,
    SetText(text) {
      editor.value = text
      editor.Changed.Fire(text)
    },
  }
  const ui = new Proxy(
    {},
    {
      get:
        (_, type) =>
        (options, children = []) => ({ type, options, children }),
    },
  )
  const builtins = { '@opencode/plugin': { defineWindow: (fn) => fn }, '@opencode/ui': ui }
  const abort = new AbortController()
  const context = vm.createContext({
    task: { signal: abort.signal },
    setInterval(fn) {
      api.tick = fn
      return 1
    },
    clearInterval() {
      api.tick = null
    },
    setTimeout(fn) {
      timers.add(fn)
      return fn
    },
    clearTimeout(fn) {
      timers.delete(fn)
    },
  })
  // OpenCode Desktop 2.6.4 expose CommonJS sans la variable globale de la VM Node.
  vm.runInContext('delete globalThis.globalThis', context)
  // Le moteur de scripts refuse les références circulaires dès le push.
  vm.runInContext(
    `
    const slice = Array.prototype.slice
    Array.prototype.slice = function(...args) {
      if(Object.prototype.toString.call(this)==='[object Arguments]') throw Error('slice incompatible avec arguments')
      return slice.apply(this,args)
    }
    const push = Array.prototype.push
    Array.prototype.push = function (...values) {
      const length = push.apply(this, values)
      try { JSON.stringify(this) }
      catch { throw Error(Error().stack) }
      return length
    }
  `,
    context,
  )
  function load(name) {
    if (builtins[name]) return builtins[name]
    const code = fs.readFileSync(path.join(dir, name), 'utf8')
    const mod = { exports: {} }
    vm.runInContext('(function(module,require){' + code + '\n})', context)(mod, load)
    return mod.exports
  }
  let version = 0
  load('init.js')({
    GetService: (k) => services[k],
    CreateSignal: () => ({
      Fire() {
        version++
      },
      Version: () => version,
    }),
    CreateEditor: () => editor,
    AddDialog: (d) => (api.dialog = d),
    AddPanel: () => assert.fail('Le panneau historique ne doit plus être enregistré'),
    AddFileViewer(spec) {
      api.viewer = spec
      return {
        Withdraw: () => {
          api.viewer = null
        },
      }
    },
    AddCommand: (c) => (c.id === 'open' ? (api.command = c) : (api.toggle = c)),
  })
  const props = { directory: '/project', sessionId: '1', width: 900, height: 700 }
  function elements(file = api.selected) {
    const list = []
    function visit(el) {
      if (!el) return
      list.push(el)
      if (Array.isArray(el.children)) el.children.forEach(visit)
    }
    const view = { Memo: (_, v, fn) => fn() }
    if (api.viewer) visit(api.viewer.render(view, { ...props, path: '/project/' + file }))
    return list
  }
  t.after(() => abort.abort())
  return Object.assign(api, {
    elements,
    editor,
    Workspace,
    select(file, ...others) {
      api.selected = file
      api.visible = [file, ...others].filter(Boolean).map((f) => 'file://' + f)
      api.tabs = [...new Set([...api.tabs, ...api.visible])]
      return api.tick()
    },
    close: () => abort.abort(),
    press: (label) =>
      elements()
        .find((e) => e.type === 'button' && e.options.text === label)
        .options.onPress(),
    flush: async () => {
      for (const fn of timers) {
        timers.delete(fn)
        await fn()
      }
    },
    svg: () =>
      elements()
        .filter((e) => e.type === 'surface')
        .map((e) => e.options.image.svg),
    text: () =>
      elements()
        .filter((e) => e.type === 'text')
        .map((e) => e.options)
        .join('\n'),
  })
}
test('OpenCode · navigation dans un document mixte sans écriture', async (t) => {
  const app = host(t),
    file = 'mixed/architecture.md'
  for (const f of [file, 'archimate/Archisurance.archimate', 'c4/context.json', 'c4/bigbank.json'])
    app.files.set(f, fs.readFileSync('docs/examples/' + f, f.endsWith('.archimate') ? null : 'utf8'))
  const source = app.files.get(file)
  await app.select(file)
  app.elements()
  await app.flush()
  assert.equal(app.svg().length, 2, app.text().slice(-500))
  const c4 = app.svg()[1]
  const m = require('../../target/dist/archimate-import').load(
    app.files.get('archimate/Archisurance.archimate'),
  )
  const g = require('../../target/dist/archimate-renderer').computeView(m, 'Layered View')
  const cis = g.nodes.find((n) => n.elementId === '1407')
  app.press('+')
  const surface = app.elements().find((e) => e.type === 'surface').options
  const pos = {
    inside: true,
    nx: 0.5 + 1.25 * ((cis.x + cis.w / 2 - g.x) / g.w - 0.5),
    ny: 0.5 + 1.25 * ((cis.y + cis.h / 2 - g.y) / g.h - 0.5),
  }
  for (const [width, height] of [
    [1200, 600],
    [300, 900],
  ]) {
    const w = Math.min(width, (height * g.w) / g.h)
    const x = width / 2 + (pos.nx - 0.5) * w,
      y = height / 2 + ((pos.ny - 0.5) * w * g.h) / g.w
    const event = { inside: true, x, y, width, height, nx: x / width, ny: y / height }
    surface.onPointerDown(event)
    surface.onPointerUp(event)
    assert.match(app.text(), /Customer Information Service/)
    app.press('Fermer')
  }
  surface.onPointerDown(pos)
  surface.onPointerUp(pos)
  assert.match(app.text(), /Customer Information Service/)
  const before = app.svg()[0]
  app.press('Business Cooperation View')
  assert.match(app.text(), /Customer Information Service/)
  app.press('Layered View ›')
  assert.equal(app.svg()[0], before)
  app.press('Plein écran')
  assert.equal(app.open, 'diagram')
  assert.ok(app.dialog.render({ Memo: (_, v, fn) => fn() }))
  assert.equal(app.svg()[1], c4)
  assert.equal(app.files.get(file), source)
  app.close()
  assert.equal(app.images.size, 0)
})

test('OpenCode · le lecteur natif reste seul pour les notes ordinaires', async (t) => {
  const app = host(t)
  const plain = '# Note\n\n````markdown\n```c4\n{}\n```\n````\n'
  app.files.set('note.md', plain)
  await app.select('note.md')
  assert.equal(app.viewer, null)
  await app.select('examples/standalone.md')
  assert.equal(app.svg().length, 1)
  await app.select('note.md')
  assert.equal(app.viewer, null)
  assert.equal(app.images.size, 0)
  app.files.set('note.md', read('standalone.md'))
  app.watches.get('note.md').Fire()
  await app.flush()
  assert.equal(app.svg().length, 1)
  app.files.set('note.md', plain)
  app.watches.get('note.md').Fire()
  await app.flush()
  assert.equal(app.viewer, null)
  await app.select('examples/standalone.md', 'note.md')
  assert.equal(app.viewer, null)
  await app.select('examples/standalone.md')
  assert.ok(app.viewer)
  await app.select(null)
  assert.equal(app.viewer, null)
  assert.equal(app.watches.size, 0)
})
test('OpenCode · un bloc C4 invalide reste consultable en source', async (t) => {
  const app = host(t)
  app.files.set('bad.md', '~~~c4\n{\n~~~')
  await app.select('bad.md')
  assert.ok(app.elements().some((e) => e.type === 'code'))
})
test('OpenCode · paquet et trois documents en lecture, aucune mutation', async (t) => {
  const app = host(t)
  assert.equal(app.command, undefined)
  const original = new Map(app.files)
  for (const name of ['shared-model', 'standalone', 'shared-views']) {
    await app.select('examples/' + name + '.md')
    assert.equal(app.svg().length, name === 'shared-model' ? 2 : 1, app.text())
    assert.ok(app.svg().every((svg) => svg.startsWith('<svg')))
    assert.equal(app.images.size, app.svg().length)
  }
  assert.deepEqual(app.files, original)
  app.close()
  assert.equal(app.images.size + app.watches.size, 0)
})
test('OpenCode · les légendes restent visibles sans support SVG de text', async (t) => {
  const app = host(t)
  await app.select('examples/shared-model.md')
  const views = app.svg()
  assert.equal(views.length, 2, app.text())
  for (const svg of views) {
    assert.doesNotMatch(svg, /<text\b|NaN|undefined/)
    assert.equal((svg.match(/<g aria-label=/g) || []).length, 9)
  }
  for (const label of ['Banque en ligne', 'Portail client', 'Angular', 'HTTPS'])
    assert.ok(views[0].includes('<title>' + label + '</title><path transform='))
  assert.ok(views[1].includes('<title>Vérifie</title><path transform='))
})
test('OpenCode · Live Preview, erreur transitoire et conflit de brouillon', async (t) => {
  const app = host(t)
  await app.select('examples/standalone.md')
  await app.press('Live Preview')
  const source = app.editor.Text()
  app.editor.SetText(source.replace('Client', 'Brouillon'))
  await app.flush()
  assert.match(app.svg()[0], /Brouillon/)
  assert.equal(app.files.get('examples/standalone.md'), source)
  app.editor.SetText(source.replace('"nodes"', 'oops'))
  await app.flush()
  assert.match(app.text(), /Dernier rendu/)
  assert.match(app.svg()[0], /Brouillon/)
  app.files.set('examples/standalone.md', source.replace('Client', 'Externe'))
  app.watches.get('examples/standalone.md').Fire()
  assert.match(app.text(), /changé sur disque/)
  assert.match(app.editor.Text(), /oops/)
  await app.press('Abandonner le brouillon')
  assert.match(app.svg()[0], /Externe/)
})
test('OpenCode · rafraîchissement du modèle, du Markdown et des inclusions', async (t) => {
  const app = host(t)
  await app.select('examples/shared-views.md')
  const update = async (file, a, b) => {
    app.files.set(file, app.files.get(file).replace(a, b))
    app.watches.get(file).Fire()
    await app.flush()
  }
  await update('examples/bigbank.json', 'Client', 'Titulaire')
  assert.match(app.svg()[0], /Titulaire/)
  await update('examples/context.json', 'Utilise', 'Consulte le site')
  assert.match(app.svg()[0], /Consulte le site/)
  await update('examples/shared-views.md', 'Contexte bancaire', 'Contexte bancaire actualisé')
  assert.match(app.editor.Text(), /actualisé/)
})
test('OpenCode · ignorer un résultat devenu obsolète', async (t) => {
  const app = host(t)
  const read = app.Workspace.ReadFileAsync
  let resolve
  app.Workspace.ReadFileAsync = () => new Promise((r) => (resolve = r))
  const pending = app.select('examples/standalone.md')
  await new Promise((done) => setImmediate(done))
  app.Workspace.ReadFileAsync = read
  await app.select('examples/shared-model.md')
  resolve({ text: 'Ancienne page' })
  await pending
  assert.equal(app.svg().length, 2)
})
test('OpenCode · paquet et contrat de surface du SDK local', () => {
  const sdk = fs.readFileSync('node_modules/@opencode/plugin/gui-experimental/opencode.d.ts', 'utf8')
  for (const field of [
    'interface UiSurfaceProps',
    'surface(props: UiSurfaceProps',
    'nx: number',
    'ny: number',
    'ReadBytesAsync(path: string)',
    'interface DialogService',
    '"fullscreen"',
  ])
    assert.ok(sdk.includes(field), field)
  const dir = 'target/extensions/architecture-preview'
  const files = fs.readdirSync(dir)
  for (const name of [
    'NOTICES.txt',
    'Inter-LICENSE.txt',
    'plugin.toml',
    'init.js',
    'architecture-markdown.js',
    'archimate-renderer.js',
    'archimate-import.js',
    'c4-renderer.js',
  ])
    assert.ok(files.includes(name))
  assert.ok(files.reduce((n, name) => n + fs.statSync(dir + '/' + name).size, 0) < 2 * 1024 ** 2)
})
