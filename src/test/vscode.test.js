const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const { createRequire } = require('node:module')
const { tmpdir } = require('node:os')
const { join, resolve } = require('node:path')
const { pathToFileURL } = require('node:url')
const vm = require('node:vm')

function editor(t) {
  const temp = fs.mkdtempSync(join(tmpdir(), 'architecture-vscode-'))
  const root = join(temp, 'projet')
  fs.mkdirSync(root)
  const uri = (fsPath) => ({ scheme: 'file', fsPath, toString: () => pathToFileURL(fsPath).href })
  const subscriptions = []
  let onRefresh
  const vscode = {
    commands: { executeCommand: (command) => {
      assert.equal(command, 'markdown.preview.refresh')
      onRefresh?.()
    } },
    workspace: {
      isTrusted: true,
      textDocuments: [],
      getWorkspaceFolder: () => ({ uri: uri(root) }),
      onDidChangeTextDocument: () => ({ dispose() {} }),
      onDidCloseTextDocument: () => ({ dispose() {} }),
    },
  }
  t.after(() => {
    for (const subscription of subscriptions) subscription.dispose()
    fs.rmSync(temp, { recursive: true, force: true })
  })
  const filename = resolve('target/extensions/architecture-preview-vscode/extension.js')
  const requireFromExtension = createRequire(filename)
  const module = { exports: {} }
  vm.runInNewContext(fs.readFileSync(filename, 'utf8'), {
    module, URL, Buffer, setTimeout, clearTimeout,
    require: (id) => id === 'vscode' ? vscode : requireFromExtension(id),
  }, { filename })
  const extension = module.exports.activate({ subscriptions })
  let prepare
  const md = extension.extendMarkdownIt({
    core: { ruler: { push: (_name, hook) => { prepare = hook } } },
    renderer: { rules: { fence: () => '<pre>source</pre>' } },
    utils: { escapeHtml: (text) => text.replaceAll('"', '&quot;').replaceAll('<', '&lt;') },
  })
  async function render(input) {
    const source = input + '\n~~~c4\n{}\n~~~\n'
    const tokens = [{ type: 'fence', info: 'c4', map: [input.split('\n').length] }]
    const env = { resourceProvider: {}, currentDocument: uri(join(root, 'architecture.md')) }
    prepare({ src: source, tokens })
    const refreshed = new Promise((resolve) => { onRefresh = resolve })
    assert.equal(md.renderer.rules.fence(tokens, 0, {}, env), '<pre>source</pre>')
    await refreshed
    return md.renderer.rules.fence(tokens, 0, {}, env)
  }
  return { root, temp, uri, open: vscode.workspace.textDocuments, render }
}

const shared = (file) => '---\nc4:\n  model: ' + file + '\n---'

test('VS Code · charge les modifications non enregistrées et affiche le bloc compilé', { timeout: 5000 }, async (t) => {
  const { root, uri, open, render } = editor(t)
  const file = join(root, 'modele.json')
  fs.writeFileSync(file, '{"nodes":[{"id":"disque","type":"person"}]}')
  open.push({ uri: uri(file), isDirty: true, getText: () => '{"nodes":[{"id":"brouillon","type":"person"}]}' })
  const html = await render(shared('modele.json'))
  assert.match(html, /data-ac-aac-view=.*brouillon/)
  assert.doesNotMatch(html, /disque/)
})

test('VS Code · conserve le bloc source et affiche un diagnostic de compilation', { timeout: 5000 }, async (t) => {
  const { render } = editor(t)
  const html = await render('~~~c4-model\n{"nodes":[]}\n~~~\n~~~c4\n{"include":["absent"]}\n~~~')
  assert.match(html, /<pre>source<\/pre>.*role="status".*Sélecteur inconnu : absent/)
})

test('VS Code · refuse les chemins et les liens symboliques hors du dossier', { timeout: 5000 }, async (t) => {
  const { root, temp, render } = editor(t)
  const outside = join(temp, 'modele.json')
  fs.writeFileSync(outside, '{"nodes":[{"id":"exterieur","type":"person"}]}')
  fs.symlinkSync(outside, join(root, 'lien.json'))
  for (const name of ['../modele.json', 'lien.json']) {
    const html = await render(shared(name))
    assert.match(html, /role="status".*Inclusion hors du dossier de travail/)
    assert.doesNotMatch(html, /data-ac-aac-view/)
  }
})
