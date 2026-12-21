const test = require('node:test')
const assert = require('node:assert/strict')
const C = require('../../../../../target/dist/c4-renderer')
const bank = require('../examples/bigbank.json')

const simple = {
  nodes: ['a', 'b', 'c'].map((id) => ({ id })),
  edges: [
    ['a', 'b'],
    ['b', 'c'],
    ['a', 'c'],
    ['c', 'a'],
    ['a', 'c'],
    ['a', 'a'],
  ].map(([from, to]) => ({ from, to })),
}
for (const direction of ['TB', 'LR'])
  test('Obstacles, bandes, cycles et ports ' + direction, () => {
    for (const [model, view] of [
      [simple, { expand: true }],
      ...Object.values(bank.views).map((v) => [bank, v]),
    ]) {
      const g = C.layout(C.computeView(model, { ...view, direction, routing: 'ortho' }))
      const ports = new Set()
      for (const e of g.edges) {
        for (const p of [e.points[0], e.points.at(-1)]) {
          const key = p.x + ',' + p.y
          assert.ok(!ports.has(key), 'Ancrage partagé ' + key)
          ports.add(key)
        }
        for (let i = 1; i < e.points.length; i++) {
          const a = e.points[i - 1],
            b = e.points[i]
          assert.ok(a.x === b.x || a.y === b.y)
          for (const n of g.nodes) {
            const hit =
              Math.min(a.x, b.x) < n.x + n.w &&
              Math.max(a.x, b.x) > n.x &&
              Math.min(a.y, b.y) < n.y + (n.group ? 36 : n.h) &&
              Math.max(a.y, b.y) > n.y
            assert.ok(!hit, e.from + ' → ' + e.to + ' coupe ' + n.id)
          }
        }
      }
    }
  })
