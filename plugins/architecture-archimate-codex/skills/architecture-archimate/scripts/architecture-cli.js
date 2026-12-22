#!/usr/bin/env node
const fs = require('node:fs'),
  { pathToFileURL, fileURLToPath } = require('node:url')
const engines = { archimate: require('./archimate-renderer'), c4: require('./c4-renderer') }
const importer = () => require('./archimate-import')
const args = process.argv.slice(2),
  json = args.includes('--json')
const [cmd, file, view] = args.filter((a) => a !== '--json')
const preview = fs.existsSync(require('node:path').join(__dirname, 'preview-server.js'))
const usage = 'Usage : validate fichier [--json] | render modèle [vue ou vue.json] | export-open-exchange modèle.json' +
  (preview ? ' | preview' : '')
const read = (path) => fs.readFileSync(path, /\.(archimate|xml)$/i.test(path) ? null : 'utf8')
function report(list) {
  const issues = [...new Map(list.map((d) => [JSON.stringify(d), d])).values()]
  if (json) console.log(JSON.stringify(issues))
  else for (const d of issues) console.error([d.severity, d.id, d.message].filter(Boolean).join(' '))
  if (issues.some((d) => d.severity === 'error')) process.exitCode = 1
}
async function run() {
  if (['--help', '-h'].includes(cmd)) {
    console.log(usage)
    return
  }
  if (preview && cmd === 'preview' && args.length === 1) {
    await require('./preview-server').launchPreview(process.cwd())
    return
  }
  if (!file || !['render', 'validate', 'export-open-exchange'].includes(cmd))
    throw Error(usage)
  const data = read(file)
  const markdown = require('./architecture-markdown')
  const options = { base: pathToFileURL(file), read: (url) => read(fileURLToPath(url)), importer }
  if (cmd === 'export-open-exchange' && (!/\.json$/i.test(file) || view))
    throw Error('L’export Open Exchange attend un fichier de modèle ArchiMate JSON')
  if (/\.md$/i.test(file)) {
    const doc = await markdown.compile(data, { engines, ...options, resolveModels: cmd === 'validate' })
    const parts = doc.parts.filter((p) => p.scene)
    if (cmd === 'render') {
      const part = view ? parts.find((p) => p.id === view) : parts[0]
      if (!part) throw Error('Bloc introuvable')
      console.log(part.svg)
    } else {
      const issues = doc.issues.concat(parts.flatMap((p) => p.scene.issues || []))
      if (doc.models.archimate) issues.push(...engines.archimate.validate(doc.models.archimate))
      if (doc.models.c4) issues.push(...engines.c4.validate(doc.models.c4, doc.specification))
      report(issues)
    }
    return
  }
  const input = typeof data === 'string' ? JSON.parse(data) : importer().load(data)
  // Les inclusions natives doivent être chargées avant de choisir la notation.
  const model = input && Object.hasOwn(input, '$include')
    ? await markdown.createResolver(options)(input, undefined, [], true)
    : input
  const arch = !!model.elements || !!model.relationships || !model.nodes
  if (cmd === 'export-open-exchange') {
    if (!arch || !model.elements) throw Error('Modèle ArchiMate attendu')
    process.stdout.write(require('./open-exchange').exportOpenExchange(model, engines.archimate))
    return
  }
  const engine = arch ? engines.archimate : engines.c4
  if (cmd === 'render') {
    const request = view?.endsWith('.json')
      ? JSON.parse(read(view))
      : (view ?? (typeof data === 'string' ? undefined : Object.keys(model.views)[0]))
    console.log(engine.render(model, request))
  } else report(engine.validate(model))
}
run().catch((e) => report([{ id: file, severity: 'error', message: e.message }]))
