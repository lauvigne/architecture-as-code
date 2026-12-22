// Produire l’aide à la saisie à partir du catalogue utilisé par le moteur.
const fs = require('node:fs')
const { catalog } = require('../../target/dist/archimate-renderer')
const id = { type: 'string', minLength: 1 },
  strings = { type: 'array', items: id }
const common = {
  id,
  name: { type: 'string' },
  documentation: { type: 'string' },
  properties: { type: ['object', 'array'] },
}
const view = {
  type: 'object',
  properties: {
    ...common,
    title: id,
    view: id,
    include: strings,
    exclude: strings,
    excludeEdges: strings,
    labels: { type: 'object', additionalProperties: { type: 'string' } },
    direction: { enum: ['TB', 'LR'] },
    routing: { enum: ['ortho', 'spline'] },
    layout: { enum: ['auto', 'native'] },
    aggregate: { type: 'boolean' },
    showNestedRelationships: { type: 'boolean', default: false },
    expand: { oneOf: [strings, { type: 'boolean' }] },
    viewpoint: { enum: catalog.viewpoints.map((v) => v.id) },
    viewpointMode: { enum: ['filter', 'validate'] },
  },
}
const list = (properties, required) => ({
  type: 'array',
  items: { type: 'object', required, properties: { ...common, ...properties } },
})
const schema = {
  $schema: 'https://json-schema.org/draft/2020-12/schema',
  title: 'Modèle ArchiMate déclaratif',
  type: 'object',
  anyOf: [{ required: ['elements'] }, { required: ['$include'] }],
  properties: {
    $include: id,
    name: id,
    elements: list(
      {
        type: { enum: Object.keys(catalog.elements) },
        parent: id,
        tags: strings,
        figureType: { enum: [0, 1] },
        junctionType: { enum: ['and', 'or'] },
        style: { type: 'object' },
      },
      ['id', 'type'],
    ),
    relationships: list(
      {
        type: { enum: catalog.relationships.flatMap((t) => [t, t.replace(/Relationship$/, '')]) },
        from: id,
        to: id,
        accessType: { enum: [0, 1, 2, 3] },
        directed: { type: 'boolean' },
        strength: { type: 'string' },
      },
      ['id', 'type', 'from', 'to'],
    ),
    views: { type: 'object', additionalProperties: view },
  },
}
const file = 'src/main/resources/archimate/model.schema.json'
const text = JSON.stringify(schema, null, 2) + '\n'
if (process.argv.includes('--write')) fs.writeFileSync(file, text)
else if (fs.readFileSync(file, 'utf8') !== text) throw Error('Schéma à régénérer')
