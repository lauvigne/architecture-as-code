const fs = require('node:fs')
const A = require('../../target/dist/archimate-renderer')
const I = require('../../target/dist/archimate-import')
const dir = 'docs/examples/archimate/'
const model = I.load(fs.readFileSync(dir + 'Archisurance.archimate'))
const views = [
  ['application', model, { view: 'Application Cooperation View' }],
  ['application-auto', model, { view: 'Application Cooperation View', layout: 'auto', direction: 'LR' }],
  ['services', JSON.parse(fs.readFileSync(dir + 'services.json', 'utf8')), 'services'],
]
for (const [file, input, view] of views) {
  const svg = A.render(input, view) + '\n'
  if (process.argv.includes('--write')) fs.writeFileSync(dir + file + '.svg', svg)
  else if (fs.readFileSync(dir + file + '.svg', 'utf8') !== svg) throw Error('Exemple à régénérer : ' + file)
}
