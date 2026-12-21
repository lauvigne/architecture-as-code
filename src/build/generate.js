// Extrait uniquement les sources MIT utilisées. La construction normale utilise l'instantané versionné.
const fs = require('node:fs'),
  path = require('node:path'),
  es = require('esbuild')
const base = process.argv[2]
if (!base) throw Error('Indiquer le répertoire du clone archi-online')
const dest = 'src/main/resources/archimate/'
const read = (p) => fs.readFileSync(path.join(base, 'src', p), 'utf8')
function emit(name, code) {
  const file = dest + name.replace(/\.tsx?$/, '.js')
  fs.mkdirSync(path.dirname(file), { recursive: true })
  const js = es.transformSync(code, {
    loader: name.endsWith('tsx') ? 'tsx' : 'ts',
    jsxFactory: 'hSvg',
    jsxFragment: 'Fragment',
    target: 'es2021',
    format: 'esm',
  }).code
  fs.writeFileSync(
    file,
    '// Adapté de archi-online (MIT), voir LICENSE.txt. Généré par src/build/generate.js.\n' + js,
  )
}
for (const mod of [
  'metamodel',
  'data/viewpoints',
  'data/relations-matrix',
  'types',
  'rules',
  'legend',
  'label-expression',
  'font-style',
  'io/archimate-xml/xml',
]) {
  const f = 'model/' + mod + '.ts'
  emit(f, read(f))
}
const xml = 'model/io/archimate-xml/parse.ts'
const parser = read(xml)
  .replace(/import \{ newId .*;/, '')
  .replace(/import \{ rebuildConnectionAdjacency .*;/, '')
  .replace(
    "const doc = new DOMParser().parseFromString(xml, 'application/xml');",
    'let counter=0; const newId=()=>"_auto"+(++counter);const doc=xml;',
  )
  .replace(/if \(doc.querySelector.*?;/, '')
  .replace(/const graphError = connectionGraphError[\s\S]*?rebuildConnectionAdjacency\(state\);/, '')
  .replace('} else if (isElementType(t)) {', '} else if (isElementType(t) || !/Model$/.test(t)) {')
emit(xml, parser)
const geom = read('canvas/geometry.ts')
emit('canvas/geometry.ts', geom.slice(geom.indexOf('export function bendpointPositions')))
for (const name of ['icons', 'NodeFigure', 'LegendFigure', 'LegendGlyph']) {
  const file = 'canvas/figures/' + name + '.tsx'
  const imports =
    "import {hSvg,Fragment,Children,cloneElement,isValidElement} from '../../../../archimate/svg-tree';\n"
  const code = read(file)
    .replace(/import \{\s+c4ElementLabelParts,[\s\S]*?from '..\/..\/model\/c4';/, '')
    .replace(/  function c4ElementTypeLine[\s\S]*?\/\/ ---- non-element/, '// ---- non-element')
    .replace(/  const c4Visual = c4ViewType[\s\S]*?return c4Figure\(element, c4Visual\);/, '')
    .replace(/import \{\s+Children,[\s\S]*?from 'react';/, '')
    .replace("import { assetDataUrl } from '../../model/assets';", 'const assetDataUrl = asset=>asset.url;')
  emit(file, imports + code)
}
const conn = read('canvas/ConnectionView.tsx')
emit(
  'canvas/edges.tsx',
  "import {hSvg,Fragment} from '../../../archimate/svg-tree';import {PLAIN_CONNECTION_TYPE} from '../model/types';\n" +
    conn.slice(conn.indexOf('function deg'), conn.indexOf('function c4StyleFor')) +
    'export {styleFor,plainStyleFor,appearanceDash}',
)
fs.writeFileSync(
  dest + 'LICENSE.txt',
  fs
    .readFileSync(path.join(base, 'LICENSE'), 'utf8')
    .replace(
      'MIT License',
      'MIT License\n\nCopyright (c) 2013-2026 Phillip Beauvoir, Jean-Baptiste Sarrodie, The Open Group',
    ),
)
