const fs = require('node:fs'),
  path = require('node:path'),
  es = require('esbuild')
const { version } = require('../../package.json')
if (typeof version !== 'string' || !/^(?:0|[1-9]\d*)(?:\.(?:0|[1-9]\d*)){2}$/.test(version))
  throw Error('The root package.json must declare a version in X.Y.Z format.')

function versioned(file, placeholder) {
  const template = fs.readFileSync(file, 'utf8')
  const result = template.replace(placeholder, placeholder.replace('@version@', version))
  if (result === template || result.includes('@version@'))
    throw Error('Could not insert the version into ' + file)
  return result
}
const opencodeManifest = versioned('extensions/opencode/plugin.toml', 'version = "@version@"')
const skillSource = 'extensions/skills/architecture-archimate'
const skillDescriptor = versioned(skillSource + '/SKILL.md', '  version: "@version@"')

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
  'Architecture as Code · generated from src/main/c4 and src/main/core. npm run sync:c4',
)
const license = fs.readFileSync("src/main/resources/archimate/LICENSE.txt", "utf8")
bundle("archimate/index.js", "archimate-renderer", "ArchiMate", license)
bundle('importers/index.js', 'archimate-import', 'ArchiMateImport', license + '\nSee NOTICES.txt')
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

// The GUI engine rejects error prototype cycles, ES5 constructors,
// and slice on arguments. Apply the adaptation only to the OpenCode package.
// The SAX reader uses a handler that throws standard Error objects.
const xmlFile = plugin + '/archimate-import.js'
let guiXml = fs.readFileSync(xmlFile, 'utf8')
for (const [before, after] of [
  ['var errors = require_errors();', 'var errors = {ParseError:Error, DOMException:Error};'],
  ['Array.prototype.slice.call(arguments)', 'Array.from(arguments)'],
  ['Array.prototype.slice.call(arguments, 1)', 'Array.from(arguments).slice(1)'],
  ['new XMLReader()', '({...XMLReader.prototype})'],
  ['new ElementAttributes()', '({...ElementAttributes.prototype, attributeNames:Object.create(null)})'],
]) {
  if (!guiXml.includes(before)) throw Error('Check the OpenCode XML adapter: ' + before)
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

const preview = require('./build-preview')(dist)
const obsidian = 'target/extensions/obsidian/architecture-as-code'
fs.mkdirSync(obsidian, { recursive: true })
fs.writeFileSync(obsidian + '/manifest.json',
  versioned('extensions/obsidian/manifest.json', '"version": "@version@"'))
for (const file of ['LICENSE', 'NOTICES.txt'])
  fs.copyFileSync(dist + '/' + file, obsidian + '/' + file)
es.buildSync({
  entryPoints: ['extensions/obsidian/main.js'],
  outfile: obsidian + '/main.js',
  bundle: true,
  format: 'cjs',
  platform: 'browser',
  target: 'es2021',
  external: ['obsidian', 'node:*'],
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
for (const file of ['references/archimate.md', 'references/c4.md']) copySkillFile(path.join(skillSource, file), file)
for (const file of preview.runtimeFiles) copySkillFile(path.join(preview.output, file), 'scripts/' + file)
copySkillFile(path.join(preview.output, 'LICENSE'), 'LICENSE')
copySkillFile(path.join(preview.output, 'NOTICES.txt'), 'NOTICES.txt')

// Preserve relative guide paths and notices for imported examples.
for (const file of [
  'docs/guides/markdown.md',
  'docs/specifications/archimate.md',
  'docs/specifications/preview.md',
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
