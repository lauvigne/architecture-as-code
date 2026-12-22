const fs = require('node:fs')
const path = require('node:path')
const { zipSync } = require('fflate')
const { version } = require('../../package.json')

const name = 'architecture-archimate'
const skill = path.join('target', 'skills', name)
const descriptor = fs.readFileSync(path.join(skill, 'SKILL.md'), 'utf8')
const frontmatter = descriptor.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/)?.[1]
const skillVersion = frontmatter?.match(/^metadata:\r?\n(?:[ \t][^\r\n]*\r?\n)*?  version: "((?:0|[1-9]\d*)(?:\.(?:0|[1-9]\d*)){2})"$/m)?.[1]
const description = frontmatter?.match(/^description: (.+)$/m)?.[1]
if (!skillVersion || !description) throw Error('Le SKILL.md généré doit déclarer une description et metadata.version au format "X.Y.Z".')
if (skillVersion !== version)
  throw Error('La version du SKILL.md généré diffère du package.json racine. Relancer npm run build.')

const tag = `v${version}`
const requestedTag = process.argv[2]
if (requestedTag && requestedTag !== tag) {
  throw Error(`Le tag ${requestedTag} ne correspond pas à la version ${version} du package.json racine (attendu : ${tag}).`)
}

const release = path.join('target', 'releases', tag)
const distribution = path.join(release, 'distribution')
fs.rmSync(release, { recursive: true, force: true })
fs.mkdirSync(distribution, { recursive: true })

function writeJson(file, data) {
  const destination = path.join(distribution, file)
  fs.mkdirSync(path.dirname(destination), { recursive: true })
  fs.writeFileSync(destination, JSON.stringify(data, null, 2) + '\n')
}

function listFiles(directory) {
  return fs.readdirSync(directory, { recursive: true, withFileTypes: true })
    .filter(entry => entry.isFile())
    .map(entry => path.relative(directory, path.join(entry.parentPath, entry.name)).split(path.sep).join('/'))
    .sort()
}

function archive(asset, directory, prefix = '') {
  const files = Object.fromEntries(listFiles(directory).map(relative => [
    prefix + relative,
    fs.readFileSync(path.join(directory, relative)),
  ]))
  fs.writeFileSync(path.join(release, `${asset}-${tag}.zip`), zipSync(files))
}

const plugin = { name, version, description }
const codex = `plugins/${name}-codex`
const claude = `plugins/${name}-claude`
fs.cpSync(skill, path.join(distribution, codex, 'skills', name), { recursive: true })
fs.cpSync(skill, path.join(distribution, claude, 'skills', name), { recursive: true })
writeJson(`${codex}/plugin.json`, {
  $schema: 'https://agent-plugins.org/schemas/1.0.0/plugin.schema.json',
  ...plugin,
})
writeJson(`${codex}/.codex-plugin/plugin.json`, { ...plugin, skills: './skills/' })
writeJson(`${claude}/.claude-plugin/plugin.json`, plugin)
writeJson('.agents/plugins/marketplace.json', {
  name: 'architecture-as-code',
  plugins: [{
    name,
    source: { source: 'local', path: `./${codex}` },
    policy: { installation: 'AVAILABLE', authentication: 'ON_INSTALL' },
  }],
})
writeJson('.claude-plugin/marketplace.json', {
  name: 'architecture-as-code',
  owner: { name: 'Architecture as Code' },
  plugins: [{ ...plugin, source: `./${claude}` }],
})

fs.cpSync(skill, path.join(distribution, 'opencode', name), { recursive: true })
writeJson('opencode/index.json', { skills: [{ name, version, files: listFiles(skill) }] })
fs.cpSync(skill, path.join(distribution, '.bob', 'skills', name), { recursive: true })

archive('architecture-as-code-skill-plugin-codex', path.join(distribution, codex))
archive('architecture-as-code-skill-plugin-claude-code', path.join(distribution, claude))
archive('architecture-as-code-skill-opencode', path.join(distribution, 'opencode'))
archive('architecture-as-code-skill-ibm-bob', path.join(distribution, '.bob'), '.bob/')
console.log(`Distribution ${tag} : ${release}`)
