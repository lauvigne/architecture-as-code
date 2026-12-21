#!/usr/bin/env node
'use strict'
const fs = require('node:fs/promises')
const path = require('node:path')
const { pathToFileURL, fileURLToPath } = require('node:url')
const md = require('./c4-markdown.js')

async function existing(file) {
  try {
    return await fs.readFile(file, 'utf8')
  } catch (e) {
    if (e.code !== 'ENOENT') throw e
  }
}
async function main([command, src, flag, target, ...rest]) {
  const check = command === 'check'
  const inPlace = flag === '--in-place' || (check && !flag)
  if (
    !['build', 'check'].includes(command) ||
    !src ||
    rest.length ||
    !(inPlace ? !target : flag === '--out' && target)
  )
    throw Error('Usage : node c4-cli.js build|check <dossier ou fichier.md> --in-place|--out <dossier>')
  const source = await fs.realpath(src)
  const dir = (await fs.stat(source)).isDirectory()
  const root = dir ? source : path.dirname(source)
  // Résoudre aussi les parents existants d'une destination à créer (/var, /private/var).
  async function canonical(file) {
    try {
      return await fs.realpath(file)
    } catch (e) {
      if (e.code !== 'ENOENT' || path.dirname(file) === file) throw e
      return path.join(await canonical(path.dirname(file)), path.basename(file))
    }
  }
  const dest = inPlace ? root : await canonical(path.resolve(target))
  if (!inPlace && (dest === root || root.startsWith(dest + path.sep))) throw Error('Sortie distincte requise')
  async function* walk(file) {
    if (!inPlace && file === dest) return
    const entries = await fs.readdir(file, { withFileTypes: true })
    for (const entry of entries) {
      const name = path.join(file, entry.name)
      if (entry.isDirectory() && !['node_modules', '.git'].includes(entry.name)) yield* walk(name)
      if (entry.isFile() && /\.md$/i.test(name)) yield name
    }
  }
  const writes = new Map()
  function emit(file, data, origin) {
    if (writes.has(file)) throw Error('Collision de sortie : ' + file)
    writes.set(file, { data, origin })
  }
  const read = async (url) => {
    const f = fileURLToPath(url)
    if (!/\.json$/i.test(f)) throw Error('Fichier JSON attendu : ' + f)
    return fs.readFile(f, 'utf8')
  }
  for await (const file of dir ? walk(source) : [source]) {
    if (!/\.md$/i.test(file)) throw Error('Fichier Markdown attendu : ' + file)
    const input = await existing(file),
      out = path.join(dest, path.relative(root, file))
    try {
      const doc = await md.compile(input, { base: pathToFileURL(file), read })
      const content = md.publish(input, doc, inPlace, (p) => {
        const name = path.basename(file, path.extname(file)) + '--' + p.id + '.svg'
        emit(path.join(path.dirname(out), 'assets', name), p.svg + '\n', file + ' #' + p.id)
        return 'assets/' + encodeURIComponent(name).replace(/\(/g, '%28').replace(/\)/g, '%29')
      })
      emit(out, content, file)
    } catch (e) {
      throw Error(file + ' : ' + e.message)
    }
  }
  let changed = 0
  for (const [file, { data, origin }] of writes) {
    if ((await canonical(file)) !== file) throw Error('Sortie redirigée par un lien : ' + file)
    const old = await existing(file)
    if (old === data) continue
    changed++
    if (check) {
      console.error((old == null ? 'Absent' : 'Obsolète') + ' : ' + file + ' (' + origin + ')')
      process.exitCode = 1
    } else {
      await fs.mkdir(path.dirname(file), { recursive: true })
      const temp = file + '.' + process.pid + '.tmp'
      await fs.writeFile(temp, data, { flag: 'wx' })
      await fs.rename(temp, file)
    }
  }
  console.log(writes.size + ' fichiers, ' + changed + (check ? ' écarts' : ' modifications'))
}
main(process.argv.slice(2)).catch((e) => {
  console.error(e.message)
  process.exitCode = 2
})
