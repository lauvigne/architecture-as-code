const fs = require('node:fs/promises')
const path = require('node:path')
const ignore = require('ignore')

const markdown = /\.(?:md|markdown)$/i
const order = new Intl.Collator('fr', { sensitivity: 'base' })
const outside = 'La ressource est hors du projet.'

class ProjectError extends Error {
  constructor(status, message) {
    super(message)
    this.status = status
  }
}

function inside(root, file) {
  const relative = path.relative(root, file)
  return relative !== '..' && !relative.startsWith('..' + path.sep) && !path.isAbsolute(relative)
}

function portable(file) {
  return file.split(path.sep).join('/')
}

function version(stats) {
  return `${stats.dev}:${stats.ino}:${stats.mtimeNs}:${stats.size}`
}

async function openProject(directory) {
  const root = await fs.realpath(directory)
  const rules = new Map()
  let snapshotRules = true

  function ignored(file, directory = false) {
    const parts = file.split('/')
    if (parts.some((part) => part.toLowerCase() === '.git')) return true
    let hidden = false
    for (let depth = 0; depth < parts.length; depth++) {
      const match = rules.get(parts.slice(0, depth).join('/'))
        ?.test(parts.slice(depth).join('/') + (directory ? '/' : ''))
      if (match?.ignored || match?.unignored) hidden = match.ignored
    }
    return hidden
  }

  async function resolve(file) {
    if (!file || file.includes('\0') || /[\\]/.test(file) || path.isAbsolute(file) ||
        (process.platform === 'win32' && file.includes(':')))
      throw new ProjectError(403, outside)
    const target = path.resolve(root, file)
    if (!inside(root, target)) throw new ProjectError(403, outside)
    const relative = portable(path.relative(root, target))
    function reserved(relativePath) {
      return relativePath.split('/').some((part) => part.toLowerCase() === '.git')
    }
    if (reserved(relative)) throw new ProjectError(403, 'Ressource indisponible.')
    const real = await fs.realpath(target)
    if (!inside(root, real)) throw new ProjectError(403, outside)
    const canonical = portable(path.relative(root, real))
    if (reserved(canonical)) throw new ProjectError(403, 'Ressource indisponible.')
    return { real, relative, canonical }
  }

  async function tree() {
    const files = []
    async function walk(directory, relative, ancestors) {
      if (snapshotRules) {
        try {
          const config = await resolve((relative ? relative + '/' : '') + '.gitignore')
          if ((await fs.stat(config.real)).isFile())
            rules.set(relative, ignore({ ignorecase: false }).add(await fs.readFile(config.real, 'utf8')))
        } catch (error) {
          if (!['ENOENT', 'ENOTDIR', 'EACCES'].includes(error.code) && !error.status) throw error
        }
      }
      const entries = await fs.readdir(directory, { withFileTypes: true })
      entries.sort((a, b) => order.compare(a.name, b.name) || (a.name < b.name ? -1 : 1))
      for (const entry of entries) {
        const name = relative ? relative + '/' + entry.name : entry.name
        if (entry.name.toLowerCase() === '.git') continue
        let stats
        try {
          const location = entry.isSymbolicLink() ? await resolve(name) : { real: path.join(directory, entry.name) }
          if (entry.isDirectory() || entry.isSymbolicLink()) {
            stats = await fs.stat(location.real, { bigint: true })
            if (stats.isDirectory() && !ancestors.has(location.real) && !ignored(name, true)) {
              await walk(location.real, name, new Set([...ancestors, location.real]))
              continue
            }
          }
          if (!markdown.test(name) || ignored(name) ||
              (location.canonical && documentIgnored(location.canonical))) continue
          stats ??= await fs.stat(location.real, { bigint: true })
          if (stats.isFile()) files.push({ path: name, id: stats.ino ? `${stats.dev}:${stats.ino}` : null, version: version(stats) })
        } catch (error) {
          if (!['ENOENT', 'ENOTDIR', 'EACCES'].includes(error.code) && !error.status) throw error
        }
      }
    }
    await walk(root, '', new Set([root]))
    return { files }
  }

  function documentIgnored(file) {
    const parts = file.split('/')
    return parts.some((_, index) => ignored(parts.slice(0, index + 1).join('/'), index < parts.length - 1))
  }

  async function read(file, kind) {
    const location = await resolve(file)
    if (kind === 'document') {
      if (!markdown.test(location.relative)) throw new ProjectError(415, 'Document Markdown attendu.')
      if (documentIgnored(location.relative) || documentIgnored(location.canonical))
        throw new ProjectError(403, 'Ce Markdown est ignoré par le .gitignore.')
    }
    const stats = await fs.stat(location.real, { bigint: true })
    if (!stats.isFile()) throw new ProjectError(404, 'Ressource introuvable.')
    return { bytes: await fs.readFile(location.real), canonical: location.canonical, version: version(stats) }
  }

  async function fileVersion(file) {
    try {
      const { real } = await resolve(file)
      return version(await fs.stat(real, { bigint: true }))
    } catch (error) {
      if (error.status || ['ENOENT', 'ENOTDIR', 'EACCES'].includes(error.code)) return null
      throw error
    }
  }

  const initial = await tree()
  snapshotRules = false
  return { root, initial, tree, read, fileVersion }
}

module.exports = { openProject, ProjectError }
