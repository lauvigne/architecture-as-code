const fs = require('node:fs')
const path = require('node:path')
const esbuild = require('esbuild')
const { name, version, license, engines } = require('../../package.json')

module.exports = function buildPreview(dist) {
  const output = 'target/cli'
  const shared = [
    'architecture-cli.js', 'open-exchange.js', 'architecture-markdown.js', 'archimate-renderer.js',
    'archimate-import.js', 'c4-renderer.js', 'viewer.css',
  ]
  const staticAssets = ['index.html', 'preview.css']
  fs.mkdirSync(output, { recursive: true })
  fs.writeFileSync(path.join(output, 'package.json'), JSON.stringify({
    name, version, license, engines, bin: { [name]: 'architecture-cli.js' },
  }, null, 2) + '\n')
  for (const file of [...shared, 'LICENSE', 'NOTICES.txt'])
    fs.copyFileSync(path.join(dist, file), path.join(output, file))
  for (const file of staticAssets)
    fs.copyFileSync(path.join('src/main/preview', file), path.join(output, file))
  const server = esbuild.buildSync({
    entryPoints: ['src/main/preview/server.js'],
    outfile: path.join(output, 'preview-server.js'),
    platform: 'node',
    target: 'node22',
    bundle: true,
    legalComments: 'inline',
    metafile: true,
  })
  const browser = esbuild.buildSync({
    entryPoints: { preview: 'src/main/preview/browser.js', 'preview-worker': 'src/main/preview/worker.js' },
    outdir: output,
    platform: 'browser',
    target: 'es2022',
    bundle: true,
    legalComments: 'inline',
    metafile: true,
  })
  const dependencies = new Set([server, browser].flatMap(({ metafile }) =>
    Object.keys(metafile.inputs).flatMap((file) => file.match(/^node_modules\/((?:@[^/]+\/)?[^/]+)\//)?.[1] || [])))
  const notices = [...dependencies].sort().map((dependency) => {
    const directory = path.join('node_modules', dependency)
    const file = fs.readdirSync(directory).find((name) => /^(?:licen[cs]e|copying)(?:[.-].+)?$/i.test(name))
    if (!file) throw Error('License notice not found for ' + dependency)
    return dependency + '\n' + fs.readFileSync(path.join(directory, file), 'utf8')
  })
  fs.appendFileSync(path.join(output, 'NOTICES.txt'), '\n\n' + notices.join('\n\n'))
  const bundles = [server, browser].flatMap(({ metafile }) => Object.keys(metafile.outputs).map((file) => path.basename(file)))
  return { output, runtimeFiles: [...shared, ...staticAssets, ...bundles] }
}
