const assert = require('node:assert/strict')
const fs = require('node:fs/promises')
const path = require('node:path')
const os = require('node:os')
const { test } = require('node:test')

test('Obsidian maps identical fences to their respective renders and diagnostics', async (t) => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), 'aac-obsidian-test-'))
  t.after(() => fs.rm(root, { force: true, recursive: true }))
  const vaultRoot = path.join(root, 'vault')
  await fs.mkdir(vaultRoot)
  await fs.copyFile('docs/examples/c4/bigbank.json', path.join(vaultRoot, 'bank.json'))
  await fs.writeFile(path.join(vaultRoot, 'context.json'), '{"$include":"views/context.json"}')
  await fs.mkdir(path.join(vaultRoot, 'views'))
  await fs.copyFile('docs/examples/c4/context.json', path.join(vaultRoot, 'views/context.json'))
  await fs.copyFile(path.join(vaultRoot, 'context.json'), path.join(root, 'outside.json'))
  let linked = true
  try {
    await fs.symlink(path.join(root, 'outside.json'), path.join(vaultRoot, 'alias.json'), 'file')
  } catch (error) {
    if (process.platform !== 'win32' || error.code !== 'EPERM') throw error
    linked = false
    t.diagnostic('Creating symbolic links requires an additional permission on this machine.')
  }

  const processors = new Map()
  class Plugin {
    registerMarkdownCodeBlockProcessor(type, render) {
      processors.set(type, render)
    }
  }
  const built = await fs.readFile('target/extensions/obsidian/architecture-as-code/main.js', 'utf8')
  const bundle = { exports: {} }
  new Function('require', 'module', built)((name) => name === 'obsidian' ? { Plugin } : require(name), bundle)
  const plugin = new bundle.exports.default()
  const files = ['bank.json', 'context.json', 'views/context.json', ...(linked ? ['alias.json'] : [])]
  plugin.app = {
    vault: {
      adapter: { getBasePath: () => vaultRoot, getFullPath: (file) => path.join(vaultRoot, file) },
      getFileByPath: (file) => files.includes(file) ? { path: file, extension: 'json' } : null,
      read: ({ path: file }) => fs.readFile(path.join(vaultRoot, file), 'utf8'),
    },
  }
  plugin.onload()

  const source = '{"id":"context","$include":"context.json"}'
  const fence = (body) => ['```c4', body, '```']
  const headers = ['---', 'c4:', '  model: bank.json', '---']
  const outside = '{"$include":"alias.json"}'
  const text = [...headers, ...fence(source), '', ...fence(source), '', ...fence(outside)].join('\n')
  const render = async (body, lineStart) => {
    const element = {
      ownerDocument: { createElement: (tag) => ({ tag, setAttribute() {} }) },
      replaceChildren(child) { this.child = child },
    }
    await processors.get('c4')(body, element, {
      sourcePath: 'note.md',
      getSectionInfo: () => ({ text, lineStart }),
    })
    return element.child
  }
  const [first, duplicate] = await Promise.all([render(source, 4), render(source, 8)])
  assert.equal(first.tag, 'img')
  assert.equal(first.alt, 'Context')
  assert.match(decodeURIComponent(first.src), /Online banking/)
  assert.equal(duplicate.tag, 'p')
  assert.match(duplicate.textContent, /Duplicate view: context/)
  if (linked) assert.match((await render(outside, 12)).textContent, /outside the vault/)
})
