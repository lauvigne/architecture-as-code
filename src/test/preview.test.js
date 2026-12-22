const assert = require('node:assert/strict')
const fs = require('node:fs/promises')
const os = require('node:os')
const path = require('node:path')
const { test } = require('node:test')
const { startPreview } = require('../../target/cli/preview-server')
const markdown = require('../../target/cli/architecture-markdown')
const c4 = require('../../target/cli/c4-renderer')

async function fixture(t) {
  const temp = await fs.mkdtemp(path.join(os.tmpdir(), 'aac-preview-test-'))
  const root = path.join(temp, 'project')
  await fs.mkdir(root)
  t.after(() => fs.rm(temp, { recursive: true, force: true }))
  return { temp, root }
}

function resource(url, type, file) {
  return fetch(new URL(`api/${type}?` + new URLSearchParams({ file }), url))
}

test('CLI preview serves visible Markdown and ignored images outside a Git repository', async (t) => {
  const { root } = await fixture(t)
  const nested = path.join(root, 'guide')
  await fs.mkdir(nested)
  await fs.mkdir(path.join(root, '.git'))
  await Promise.all([
    fs.writeFile(path.join(root, '.gitignore'), 'caché.md\n*.svg\n'),
    fs.writeFile(path.join(root, '.git', 'note.md'), '# Invisible'),
    fs.writeFile(path.join(root, 'README.md'), '# Accueil'),
    fs.writeFile(path.join(root, 'caché.md'), '# Invisible'),
    fs.writeFile(path.join(nested, '.gitignore'), 'interne*\n'),
    fs.writeFile(path.join(nested, 'interne.md'), '# Invisible'),
    fs.writeFile(path.join(nested, 'brouillon.MARKDOWN'), '# Brouillon'),
    fs.writeFile(path.join(nested, 'image.svg'), '<svg xmlns="http://www.w3.org/2000/svg"/>'),
  ])
  const { url, close } = await startPreview(root)
  t.after(close)
  assert.equal(new URL(url).hostname, '127.0.0.1')
  const { files } = await (await fetch(url + 'api/tree')).json()
  assert.deepEqual(files.map((file) => file.path).sort(), ['README.md', 'guide/brouillon.MARKDOWN'])
  assert.equal(await (await resource(url, 'document', 'README.md')).text(), '# Accueil')
  assert.match(await (await resource(url, 'document', 'caché.md')).text(), /ignored by \.gitignore/)
  assert.equal((await resource(url, 'image', 'guide/image.svg')).headers.get('content-type'), 'image/svg+xml')
  assert.equal((await resource(url, 'document', '.git/note.md')).status, 403)
})

test('CLI preview confines images and documents to the launch directory', async (t) => {
  const { temp, root } = await fixture(t)
  const external = path.join(temp, 'externe.md')
  await fs.writeFile(external, '# Extérieur')
  const { url, close } = await startPreview(root)
  t.after(close)
  const outside = await resource(url, 'document', '../externe.md')
  assert.equal(outside.status, 403)
  assert.match(await outside.text(), /outside the project/)
  try {
    await fs.symlink(external, path.join(root, 'raccourci.md'), 'file')
  } catch (error) {
    if (process.platform !== 'win32' || error.code !== 'EPERM') throw error
    t.diagnostic('Creating symbolic links requires an additional permission on this machine.')
    return
  }
  const link = await resource(url, 'document', 'raccourci.md')
  assert.equal(link.status, 403)
  assert.match(await link.text(), /outside the project/)
})

test('CLI preview reports saves and updates the visible file list', { timeout: 10000 }, async (t) => {
  const { root } = await fixture(t)
  const draft = path.join(root, 'brouillon.md')
  await fs.writeFile(draft, '# Brouillon')
  const { url, close } = await startPreview(root)
  t.after(close)
  const response = await fetch(url + 'api/events', { signal: AbortSignal.timeout(6000) })
  const reader = response.body.pipeThrough(new TextDecoderStream()).getReader()
  try {
    assert.match((await reader.read()).value, /event: ready/)
    await fs.rename(draft, path.join(root, 'guide.md'))
    let seen = ''
    while (!seen.includes('"tree":true')) {
      const chunk = await reader.read()
      assert.equal(chunk.done, false)
      seen += chunk.value
    }
    const { files } = await (await fetch(url + 'api/tree')).json()
    assert.deepEqual(files.map((file) => file.path), ['guide.md'])
  } finally {
    await reader.cancel()
  }
})

test('CLI preview keeps other diagrams available when one block is invalid', async () => {
  const input = [
    '~~~c4-model\n{"nodes":[{"id":"a","label":"A","type":"person"}]}\n~~~',
    '~~~c4\n{"id":"avant","include":["a"]}\n~~~',
    '~~~c4\n{\n~~~',
    '~~~c4\n{"id":"apres","include":["a"]}\n~~~',
  ].join('\n\n')
  const { parts } = await markdown.compile(input, { engines: { c4 }, preview: true })
  assert.deepEqual(parts.filter((part) => part.scene).map((part) => part.id), ['avant', 'apres'])
  assert.match(parts.find((part) => part.error).error, /Line/)
  await assert.rejects(markdown.compile(input, { engines: { c4 } }), /Line/)
})
