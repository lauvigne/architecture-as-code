const test = require('node:test')
const assert = require('node:assert/strict')
const md = require('../c4-markdown')
const fs = require('node:fs')
const path = require('node:path')

const base = 'https://example.org/docs/architecture.md'
const block = (type, obj) => '~~~' + type + '\n' + JSON.stringify(obj) + '\n~~~\n'
const front = '---\nc4:\n  model: ../model.json\n---\n'
test('Shared model, relative path, and local override', async () => {
  const files = {
    '/model.json': { nodes: [{ id: 'a' }, { id: 'b' }], edges: [{ from: 'a', to: 'b' }] },
    '/views/main.json': { $include: 'defaults.json', direction: 'LR' },
    '/views/defaults.json': { include: ['a', 'b'] },
  }
  let reads = 0
  const read = (url) => {
    reads++
    return JSON.stringify(files[new URL(url).pathname])
  }
  const view = { $include: '../views/main.json' }
  const source = front + block('c4', { ...view, direction: 'TB' }) + block('c4', view)
  const { parts } = await md.compile(source, { base, read })
  assert.equal(reads, 3)
  assert.match(parts[0].svg, /width="264"/)
  assert.match(parts[1].svg, /height="148"/)
  assert.equal(files['/views/main.json'].direction, 'LR')
})
test('Diagnostics', async () => {
  await assert.rejects(
    md.compile(front + block('c4', {}), { base, read: () => JSON.stringify({ $include: 'model.json' }) }),
    /Circular inclusion/,
  )
  await assert.rejects(md.compile('texte\n~~~c4\n{\n~~~'), /line 2/i)
  await assert.rejects(md.compile('~~~c4\n{}'), /Unclosed/)
  await assert.rejects(
    md.compile(front + block('c4', {}), {
      base,
      read: () => {
        throw Error('Absent')
      },
    }),
    /model.json.*Absent/,
  )
})
test('Inline specification, other code blocks, and line endings', async () => {
  const source = fs.readFileSync(path.join(__dirname, '../examples/standalone.md'), 'utf8')
  const content = ('~~~~example\n~~~c4\nbad\n~~~\n~~~~\n' + source).replace(/\n/g, '\r\n')
  const doc = await md.compile(content)
  assert.match(doc.parts.at(-1).svg, /#6541a2/)
  const output = md.publish(content, doc, true, () => 'a.svg')
  assert.match(output, /bad\r\n~~~/)
  assert.equal(
    md.publish(output, await md.compile(output), true, () => 'a.svg'),
    output,
  )
})
