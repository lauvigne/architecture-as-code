const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const Ajv2020 = require('ajv/dist/2020')
const schema = require('../main/resources/archimate/model.schema.json')

test('Schéma ArchiMate · valide les modèles et les vues documentés', () => {
  const validate = new Ajv2020({ allowUnionTypes: true }).compile(schema)
  const model = require('../../docs/examples/archimate/services.json')
  const guide = fs.readFileSync('docs/guides/markdown.md', 'utf8')
  const included = JSON.parse(guide.match(/```json\n([\s\S]*?)\n```/)[1])
  for (const input of [
    model, included, { $include: included.$include, elements: [] },
    { elements: [], views: { test: { labels: { r1: 'Lit' } } } },
  ]) assert.equal(validate(input), true, JSON.stringify(validate.errors))
  for (const input of [{}, { $include: '' }, { elements: [], views: { test: { labels: ['r1'] } } }])
    assert.equal(validate(input), false)
})
