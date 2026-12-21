#!/usr/bin/env node
const fs = require('node:fs'),
  { pathToFileURL, fileURLToPath } = require('node:url')
const engines = { archimate: require('./archimate-renderer'), c4: require('./c4-renderer') }
const importer = () => require('./archimate-import')
const args = process.argv.slice(2),
  json = args.includes('--json')
const [cmd, file, view] = args.filter((a) => a !== '--json')
const read = (path) => fs.readFileSync(path, /\.(archimate|xml)$/i.test(path) ? null : 'utf8')
function report(list) {
  const issues = [...new Map(list.map((d) => [JSON.stringify(d), d])).values()]
  if (json) console.log(JSON.stringify(issues))
  else for (const d of issues) console.error(d.severity, d.id, d.message)
  if (issues.some((d) => d.severity === 'error')) process.exitCode = 1
}
async function run() {
  if (!file || !['render', 'validate'].includes(cmd))
    throw Error('Usage : validate fichier [--json] | render modèle [vue ou vue.json]')
  const data = read(file)
  if (/\.md$/i.test(file)) {
    const doc = await require('./architecture-markdown').compile(data, {
      engines,
      base: pathToFileURL(file),
      read: (url) => read(fileURLToPath(url)),
      importer,
    })
    const parts = doc.parts.filter((p) => p.scene)
    if (cmd === 'render') {
      const part = view ? parts.find((p) => p.id === view) : parts[0]
      if (!part) throw Error('Bloc introuvable')
      console.log(part.svg)
    } else {
      const checked = new Set(),
        issues = parts.flatMap((p) => p.scene.issues || [])
      for (const p of parts)
        if (p.type === 'archimate' && !checked.has(p.model)) {
          checked.add(p.model)
          issues.push(...engines.archimate.validate(p.model))
        }
      report(issues)
    }
    return
  }
  const model = typeof data === 'string' ? JSON.parse(data) : importer().load(data)
  const arch = !!model.elements || !!model.relationships || !model.nodes
  const engine = arch ? engines.archimate : engines.c4
  if (cmd === 'render') {
    const request = view?.endsWith('.json')
      ? JSON.parse(read(view))
      : (view ?? (typeof data === 'string' ? undefined : Object.keys(model.views)[0]))
    console.log(engine.render(model, request))
  } else if (arch) report(engine.validate(model))
  else {
    for (const v of Object.values(model.views || {}).concat({ include: [] })) engine.computeView(model, v)
    report([])
  }
}
run().catch((e) => report([{ id: file, severity: 'error', message: e.message }]))
