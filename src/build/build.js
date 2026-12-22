const fs = require('node:fs'),
  path = require('node:path'),
  es = require('esbuild')
const { version } = require('../../package.json')
if (typeof version !== 'string' || !/^(?:0|[1-9]\d*)(?:\.(?:0|[1-9]\d*)){2}$/.test(version))
  throw Error('Le package.json racine doit déclarer une version au format X.Y.Z.')

function versioned(file, placeholder) {
  const template = fs.readFileSync(file, 'utf8')
  const result = template.replace(placeholder, placeholder.replace('@version@', version))
  if (result === template || result.includes('@version@'))
    throw Error('Injection de version impossible dans ' + file)
  return result
}
const opencodeManifest = versioned('extensions/opencode/plugin.toml', 'version = "@version@"')
const skillDescriptor = versioned('extensions/skills/architecture-archimate/SKILL.md', '  version: "@version@"')

const dist = 'target/dist'
fs.mkdirSync(dist, { recursive: true })
function bundle(entry, name, global, notice = '') {
  const source = es.buildSync({
    entryPoints: ['src/main/' + entry],
    write: false,
    bundle: true,
    platform: 'browser',
    format: 'cjs',
    target: 'es2021',
    legalComments: 'inline',
  }).outputFiles[0].text
  const code =
    '/*! ' +
    notice +
    ' */\n;(function(factory){\n' +
    "if(typeof module==='object'&&module.exports)module.exports=factory();else if(typeof define==='function'&&define.amd)define([],factory);else globalThis." +
    global +
    '=factory()\n})(function(){function require(name){throw Error(name)} const module={exports:{}},exports=module.exports;\n' +
    source +
    '\nreturn module.exports})\n'
  fs.writeFileSync(path.join(dist, name + '.js'), code)
}
bundle(
  'c4/index.js',
  'c4-renderer',
  'C4',
  'Architecture as Code · généré depuis src/main/c4 et src/main/core. npm run sync:c4',
)
const license = fs.readFileSync("src/main/resources/archimate/LICENSE.txt", "utf8")
bundle("archimate/index.js", "archimate-renderer", "ArchiMate", license)
bundle('importers/index.js', 'archimate-import', 'ArchiMateImport', license + '\nVoir NOTICES.txt')
const notices = ['utif', 'pako', 'fflate', '@xmldom/xmldom'].map(
  (name) => name + '\n' + fs.readFileSync('node_modules/' + name + '/LICENSE', 'utf8'),
)
const likeC4License = fs.readFileSync('docs/examples/c4/LICENSE-LikeC4.txt', 'utf8')
fs.writeFileSync(dist + '/NOTICES.txt', [license, likeC4License, ...notices].join('\n\n'))
fs.copyFileSync('LICENSE', dist + '/LICENSE')
bundle("viewer/web.js", "architecture-markdown", "ArchitectureMarkdown")
fs.copyFileSync('src/main/viewer/viewer.css', dist + '/viewer.css')
fs.copyFileSync('src/main/cli/architecture-cli.js', dist + '/architecture-cli.js')
fs.copyFileSync('src/main/cli/open-exchange.js', dist + '/open-exchange.js')
const plugin = 'target/extensions/architecture-preview'
fs.mkdirSync(plugin, { recursive: true })
for (const file of fs.readdirSync('extensions/opencode'))
  if (file !== 'plugin.toml' && /\.(js|toml|txt)$/.test(file))
    fs.copyFileSync('extensions/opencode/' + file, plugin + '/' + file)
fs.writeFileSync(plugin + '/plugin.toml', opencodeManifest)
for (const file of fs.readdirSync(dist))
  if (!['architecture-cli.js', 'open-exchange.js'].includes(file) && !file.endsWith('.css'))
    fs.copyFileSync(dist + '/' + file, plugin + '/' + file)

// Le moteur GUI refuse les cycles des prototypes d’erreur, les constructeurs
// ES5 et slice sur arguments. Adapter uniquement le paquet OpenCode.
// Le lecteur SAX utilise un gestionnaire qui lève des Error ordinaires.
const xmlFile = plugin + '/archimate-import.js'
let guiXml = fs.readFileSync(xmlFile, 'utf8')
for (const [before, after] of [
  ['var errors = require_errors();', 'var errors = {ParseError:Error, DOMException:Error};'],
  ['Array.prototype.slice.call(arguments)', 'Array.from(arguments)'],
  ['Array.prototype.slice.call(arguments, 1)', 'Array.from(arguments).slice(1)'],
  ['new XMLReader()', '({...XMLReader.prototype})'],
  ['new ElementAttributes()', '({...ElementAttributes.prototype, attributeNames:Object.create(null)})'],
]) {
  if (!guiXml.includes(before)) throw Error('Adaptation XML OpenCode à vérifier : ' + before)
  guiXml = guiXml.replaceAll(before, after)
}
fs.writeFileSync(xmlFile, guiXml)

const vscode = 'target/extensions/architecture-preview-vscode'
fs.mkdirSync(vscode, { recursive: true })
const vscodeManifest = require('../../extensions/vscode/package.json')
fs.writeFileSync(vscode + '/package.json', JSON.stringify({ ...vscodeManifest, version }, null, 2) + '\n')
for (const file of ['extension.js', 'README.md'])
  fs.copyFileSync('extensions/vscode/' + file, vscode + '/' + file)
for (const file of ['c4-renderer.js', 'archimate-renderer.js', 'archimate-import.js',
  'architecture-markdown.js', 'viewer.css', 'LICENSE', 'NOTICES.txt'])
  fs.copyFileSync(dist + '/' + file, vscode + '/' + file)
es.buildSync({
  entryPoints: ['extensions/vscode/preview.js'],
  outfile: vscode + '/preview.js',
  bundle: true,
  platform: 'browser',
  target: 'es2022',
  legalComments: 'inline',
})

const skill = 'target/skills/architecture-archimate'
fs.rmSync(skill, { recursive: true, force: true })
function copySkillFile(source, relative) {
  const destination = path.join(skill, relative)
  fs.mkdirSync(path.dirname(destination), { recursive: true })
  fs.copyFileSync(source, destination)
}

fs.mkdirSync(skill, { recursive: true })
fs.writeFileSync(path.join(skill, 'SKILL.md'), skillDescriptor)
for (const file of [
  'architecture-cli.js',
  'architecture-markdown.js',
  'archimate-renderer.js',
  'archimate-import.js',
  'c4-renderer.js',
  'open-exchange.js',
]) copySkillFile(path.join(dist, file), 'scripts/' + file)
copySkillFile(path.join(dist, 'LICENSE'), 'LICENSE')
copySkillFile(path.join(dist, 'NOTICES.txt'), 'NOTICES.txt')

// Conserver les chemins relatifs des guides et les notices des exemples repris.
for (const file of [
  'docs/guides/markdown.md',
  'docs/specifications/archimate.md',
  'docs/examples/archimate/services.json',
  'docs/examples/archimate/Archisurance.archimate',
  'docs/examples/c4/bigbank.json',
  'docs/examples/c4/context.json',
  'docs/examples/c4/LICENSE-LikeC4.txt',
  'docs/examples/mixed/architecture.md',
  'src/main/resources/archimate/model.schema.json',
  'src/main/resources/archimate/model/data/viewpoints.js',
  'src/main/resources/archimate/model/data/relations-matrix.js',
]) copySkillFile(file, 'references/' + file)

require('./build-preview')(dist)
