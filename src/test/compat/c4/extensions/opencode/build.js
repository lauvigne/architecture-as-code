// Assemblage local. Le dossier chargé par OpenCode contient ses propres modules.
const fs = require('node:fs')
const path = require('node:path')
function build(destination = path.resolve(__dirname, '../../dist/c4-preview')) {
  fs.mkdirSync(destination, { recursive: true })
  for (const file of [
    'plugin.toml',
    'init.js',
    'preview.js',
    'outlines.js',
    'glyphs.js',
    'Inter-LICENSE.txt',
    '../../c4-renderer.js',
    '../../c4-markdown.js',
  ]) {
    fs.copyFileSync(path.resolve(__dirname, file), path.join(destination, path.basename(file)))
  }
  return destination
}
if (require.main === module) {
  const local = process.argv[2] === '--project'
  const destination = local ? path.resolve(__dirname, '../../../../../../.opencode/plugins/c4-preview') : undefined
  console.log(build(destination))
}
module.exports = build
