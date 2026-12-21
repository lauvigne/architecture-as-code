const test = require('node:test')
const assert = require('node:assert/strict')
const C = require('../../../../../target/dist/c4-renderer')
const bank = require('../examples/bigbank.json')

const fs = require('node:fs'),
  vm = require('node:vm')
test('UMD sans DOM, global et AMD', () => {
  const js = fs.readFileSync(require.resolve('../../../../../target/dist/c4-renderer'), 'utf8')
  const ctx = {}
  vm.runInNewContext(js, ctx)
  let amd
  vm.runInNewContext(js, { define: Object.assign((deps, f) => (amd = f()), { amd: true }) })
  for (const api of [ctx.C4, amd]) assert.equal(api.render(bank, 'context'), C.render(bank, 'context'))
})
test('Échappement et libellé long', () => {
  const svg = C.render({ nodes: [{ id: 'x"', label: '<a>&' + 'M'.repeat(65) }] })
  assert.ok(svg.includes('&lt;a&gt;&amp;') && svg.includes('x&quot;'))
  assert.ok(!svg.includes('<a>'))
})
test('Les douze exemples correspondent au moteur', () => {
  for (const [name, v] of Object.entries(bank.views))
    for (const direction of ['TB', 'LR'])
      for (const routing of ['ortho', 'spline']) {
        const svg = C.render(bank, { ...v, direction, routing })
        assert.doesNotMatch(svg, /NaN|Infinity|undefined/)
        if (routing === 'spline') assert.match(svg, / C/)
        assert.equal(
          svg + '\n',
          fs.readFileSync(
            __dirname + '/../examples/svg/' + [name, direction, routing].join('-') + '.svg',
            'utf8',
          ),
        )
      }
})

test('Les nœuds, les légendes et les tracés restent dans le viewBox', () => {
  for (const view of Object.values(bank.views)) {
    for (const direction of ['TB', 'LR']) {
      const g = C.layout(C.computeView(bank, { ...view, direction }))
      const boxes = [...g.nodes, ...g.edges.flatMap((e) => [...e.points, e.caption])]
      for (const box of boxes.filter(Boolean)) {
        assert.ok(box.x >= g.x && box.y >= g.y)
        assert.ok(box.x + (box.w || 0) <= g.x + g.w && box.y + (box.h || 0) <= g.y + g.h)
      }
    }
  }
})
