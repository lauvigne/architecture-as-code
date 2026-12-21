const test = require('node:test')
const assert = require('node:assert/strict')
const C = require('../../../../../target/dist/c4-renderer')
const bank = require('../examples/bigbank.json')

test('Régression isotonique pondérée', () => {
  assert.deepEqual(C.isotonic([8, 0, 9, 1], [1, 3, 1, 1]), [2, 2, 5, 5])
  assert.deepEqual(C.isotonic([5, 4, 0], [1, 1, 1]), [3, 3, 3])
})
function graph(pairs) {
  const nodes = [...new Set(pairs.flat())].map((id) => ({ id }))
  const edges = pairs.map(([from, to]) => ({ from, to }))
  return C.layout(C.computeView({ nodes, edges }))
}
test('Rangs du losange, cycle et croisements', () => {
  const diamond = graph([
    ['a', 'b'],
    ['a', 'c'],
    ['c', 'd'],
    ['b', 'd'],
  ])
  assert.deepEqual(
    diamond.nodes.map((n) => n.rank),
    [0, 1, 1, 2],
  )
  const cycle = graph([
    ['a', 'b'],
    ['b', 'c'],
    ['c', 'a'],
  ])
  assert.deepEqual(
    cycle.nodes.map((n) => n.rank),
    [0, 1, 2],
  )
  assert.equal(cycle.edges[2].from, 'c')
  const g = graph([
    ['a', 'b'],
    ['c', 'd'],
    ['a', 'd'],
  ])
  const x = (id) => g.nodes.find((n) => n.id === id).x
  assert.ok((x('a') - x('c')) * (x('b') - x('d')) > 0)
})
for (const direction of ['TB', 'LR'])
  test('Géométrie ' + direction, () => {
    for (const view of Object.values(bank.views)) {
      const { nodes } = C.layout(C.computeView(bank, { ...view, direction }))
      for (const n of nodes) {
        const p = nodes.find((t) => t.id === n.parent)
        if (p) assert.ok(n.x >= p.x && n.y >= p.y + 36 && n.x + n.w <= p.x + p.w && n.y + n.h <= p.y + p.h)
        for (const b of nodes)
          if (b !== n && b.parent === n.parent)
            assert.ok(b.x + b.w <= n.x || n.x + n.w <= b.x || b.y + b.h <= n.y || n.y + n.h <= b.y)
      }
    }
  })

test('Deux arêtes croisées au départ retrouvent le même ordre aux deux rangs', () => {
  const nodes = ['a', 'b', 'c', 'd'].map((id) => ({ id }))
  const edges = [
    { from: 'a', to: 'd' },
    { from: 'b', to: 'c' },
  ]
  const [a, b, c, d] = C.layout(C.computeView({ nodes, edges })).nodes
  assert.ok((a.x - b.x) * (d.x - c.x) > 0)
})

test('Vue vide, chaîne et concept isolé', () => {
  assert.doesNotMatch(C.render({ nodes: [] }), /Infinity|NaN/)
  const nodes = ['a', 'b', 'c', 'd'].map((id) => ({ id }))
  const edges = [
    { from: 'a', to: 'b' },
    { from: 'b', to: 'c' },
  ]
  const g = C.layout(C.computeView({ nodes, edges }))
  assert.deepEqual(
    g.nodes.map((n) => n.rank),
    [0, 1, 2, 0],
  )
})
