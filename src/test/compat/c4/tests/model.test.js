const test = require('node:test')
const assert = require('node:assert/strict')
const C = require('../../../../../target/dist/c4-renderer')
const bank = require('../examples/bigbank.json')

test('Identifiants et références', () => {
  const run = (nodes, edges) => C.computeView({ nodes, edges })
  assert.throws(() => run([{ id: 'x' }, { id: 'x' }]), /dupliqué.*x/)
  assert.throws(() => run([{ id: 'x', parent: 'y' }]), /absent.*y/)
  assert.throws(
    () =>
      run([
        { id: 'x', parent: 'y' },
        { id: 'y', parent: 'x' },
      ]),
    /Cycle/,
  )
  assert.throws(() => run([{ id: 'x' }], [{ from: 'x', to: 'missing' }]), /missing/)
  const e = { id: 'duplicate', from: 'x', to: 'x' }
  assert.throws(() => run([{ id: 'x' }], [e, e]), /duplicate/)
  assert.throws(() => C.computeView(bank, { include: ['unknown'] }), /unknown/)
})
test('Rendu immuable et reproductible', () => {
  const original = structuredClone(bank)
  const svg = C.render(bank, 'containers')
  assert.equal(C.render(bank, 'containers'), svg)
  assert.deepEqual(original, bank)
})
