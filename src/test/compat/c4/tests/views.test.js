const test = require('node:test')
const assert = require('node:assert/strict')
const C = require('../../../../../target/dist/c4-renderer')
const bank = require('../examples/bigbank.json')

function ids(include, hierarchy = 'flat', exclude = []) {
  return C.computeView(bank, { include: [include], hierarchy, exclude }).nodes.map((n) => n.id)
}
test('Sélecteurs et hiérarchie', () => {
  assert.deepEqual(ids('*'), ['customer', 'bank'])
  assert.deepEqual(ids('api.*'), ['login', 'reset', 'summary', 'security', 'facade', 'mail'])
  assert.equal(ids('banking.**').length, 11)
  assert.deepEqual(ids('type:database', 'full'), ['bank', 'banking', 'db'])
  assert.deepEqual(ids('type:database', 'parent'), ['banking', 'db'])
  assert.deepEqual(ids('tag:security', 'flat', ['reset']), ['login', 'security'])
  assert.deepEqual(ids('-> security'), ['login', 'reset', 'security'])
  assert.deepEqual(ids('security ->'), ['db', 'security'])
  assert.deepEqual(ids('-> security ->'), ['db', 'login', 'reset', 'security'])
  const m = structuredClone(bank)
  m.nodes.push({ id: 'extra', parent: 'api' })
  assert.equal(C.computeView(m, { include: ['api.*'], hierarchy: 'flat' }).nodes.length, 7)
})
test('Un parent de contexte ne résume pas ses enfants absents', () => {
  assert.deepEqual(C.computeView(bank, { include: ['db', 'email'] }).edges, [])
  const [e] = C.computeView(bank, { include: ['banking', 'email'] }).edges
  assert.deepEqual(e, { from: 'banking', to: 'email', label: 'SMTP', relations: ['mail-email'] })
})
test('Agrégation orientée, dépliage et surcharges locales', () => {
  const m = {
    nodes: [{ id: 'a' }, { id: 'b' }],
    edges: [1, 2, 3].map((i) => ({ id: 'r' + i, from: 'a', to: 'b', label: String(i) })),
  }
  m.edges.push({ id: 'back', from: 'b', to: 'a' })
  const view = C.computeView(m, { expand: ['r2'], labels: { 'a->b': 'Deux', r2: 'Seul' } })
  assert.deepEqual(
    view.edges.map((e) => e.relations),
    [['r1', 'r3'], ['r2'], ['back']],
  )
  assert.deepEqual(
    view.edges.map((e) => e.label),
    ['Deux', 'Seul', ''],
  )
  assert.equal(C.computeView(m, { excludeEdges: ['r3', 'back'] }).edges[0].relations.length, 2)
  assert.equal(C.computeView(m).edges[0].label, '3 relations')
})
