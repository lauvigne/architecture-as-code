const fs = require('node:fs'),
  path = require('node:path'),
  es = require('esbuild')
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
bundle("archimate/model.js", "archimate-renderer", "ArchiMate", license)
