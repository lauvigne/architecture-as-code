const test = require('node:test')
const assert = require('node:assert/strict')
const { execFileSync, spawnSync } = require('node:child_process')
const fs = require('node:fs')
const { tmpdir } = require('node:os')
const { join, resolve } = require('node:path')
const { unzipSync, strFromU8 } = require('fflate')
const { version } = require('../../package.json')

const name = 'architecture-archimate'
const tag = 'v' + version
const packaging = resolve('src/build/package-skill.js')
const publishing = resolve('src/build/publish-skill.sh')

function workspace(t) {
  const cwd = fs.mkdtempSync(join(tmpdir(), 'architecture-distribution-'))
  t.after(() => fs.rmSync(cwd, { force: true, recursive: true }))
  return cwd
}

test('Distribution builds four usable archives at the common version', (t) => {
  const cwd = workspace(t)
  const skill = join('target', 'skills', name)
  fs.cpSync(skill, join(cwd, skill), { recursive: true })
  execFileSync(process.execPath, [packaging, tag], { cwd })
  const release = join(cwd, 'target', 'releases', tag)
  const channels = {
    'ibm-bob': { asset: 'architecture-as-code-skill-ibm-bob', base: '.bob/skills/' + name },
    'opencode': { asset: 'architecture-as-code-skill-opencode', base: name },
    'codex': { asset: 'architecture-as-code-skill-plugin-codex', base: 'skills/' + name },
    'claude-code': { asset: 'architecture-as-code-skill-plugin-claude-code', base: 'skills/' + name },
  }
  assert.deepEqual(fs.readdirSync(release).filter((file) => file.endsWith('.zip')).sort(),
    Object.values(channels).map(({ asset }) => asset + '-' + tag + '.zip').sort())
  const workflows = ['references/archimate.md', 'references/c4.md']
  for (const [channel, { asset, base }] of Object.entries(channels)) {
    const archive = join(release, asset + '-' + tag + '.zip')
    const files = unzipSync(fs.readFileSync(archive))
    const descriptor = strFromU8(files[base + '/SKILL.md'])
    assert.ok(descriptor.includes('  version: "' + version + '"'))
    for (const path of ['LICENSE', 'NOTICES.txt', 'scripts/architecture-cli.js', 'scripts/preview-server.js',
      'scripts/preview.js', 'scripts/preview-worker.js', 'scripts/index.html', 'scripts/preview.css', 'scripts/viewer.css',
      'references/docs/specifications/preview.md', ...workflows])
      assert.ok(files[base + '/' + path], channel + ' : ' + path)
    for (const file of Object.keys(files)) {
      const local = join(cwd, channel, file)
      fs.mkdirSync(join(local, '..'), { recursive: true })
      fs.writeFileSync(local, files[file])
    }
    const root = join(cwd, channel, base)
    const cli = join(root, 'scripts/architecture-cli.js')
    assert.match(execFileSync(process.execPath, [cli, '--help'], { encoding: 'utf8', cwd }), /\| preview/)
    const result = execFileSync(process.execPath, [
      cli, 'validate',
      join(root, 'references/docs/examples/mixed/architecture.md'), '--json',
    ], { encoding: 'utf8', cwd })
    assert.deepEqual(JSON.parse(result), [], channel)
  }
  const opencode = JSON.parse(fs.readFileSync(join(cwd, 'opencode/index.json')))
  assert.equal(opencode.skills[0].version, version)
  assert.ok(opencode.skills[0].files.includes('SKILL.md'))
  for (const workflow of workflows) assert.ok(opencode.skills[0].files.includes(workflow), workflow)
  for (const [channel, manifest] of [['codex', '.codex-plugin'], ['claude-code', '.claude-plugin']])
    assert.equal(JSON.parse(fs.readFileSync(join(cwd, channel, manifest, 'plugin.json'))).version, version)
})

test('Distribution publishes to a local repository and protects the active version', (t) => {
  const cwd = workspace(t)
  const local = join(cwd, 'projet')
  const origin = join(cwd, 'origin.git')
  fs.mkdirSync(local)
  const git = (...args) => execFileSync('git', args, { cwd: local, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim()
  git('init', '-q')
  git('init', '-q', '--bare', origin)
  git('remote', 'add', 'origin', origin)
  const ref = 'refs/heads/skill-distribution'
  const head = () => git('--git-dir=' + origin, 'rev-parse', ref)
  function prepare(v, content) {
    const distribution = join(local, 'target/releases/v' + v, 'distribution')
    fs.mkdirSync(join(distribution, 'opencode'), { recursive: true })
    fs.writeFileSync(join(distribution, 'opencode/index.json'), JSON.stringify({ skills: [{ version: v }] }))
    fs.writeFileSync(join(distribution, 'notice.txt'), content)
  }
  function publish(v) {
    return spawnSync('bash', [publishing, 'v' + v], {
      cwd: local, encoding: 'utf8',
      env: { ...process.env, GIT_AUTHOR_NAME: 'Test', GIT_AUTHOR_EMAIL: 'test@example.invalid',
        GIT_COMMITTER_NAME: 'Test', GIT_COMMITTER_EMAIL: 'test@example.invalid' },
    })
  }
  prepare('1.1.0', 'version courante')
  let result = publish('1.1.0')
  assert.equal(result.status, 0, result.stderr)
  const first = head()
  assert.equal(git('--git-dir=' + origin, 'show', ref + ':notice.txt'), 'version courante')
  result = publish('1.1.0')
  assert.equal(result.status, 0, result.stderr)
  assert.equal(head(), first)
  prepare('1.0.0', 'version antérieure')
  result = publish('1.0.0')
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /reste en version 1\.1\.0/)
  assert.equal(head(), first)
  prepare('1.1.0', 'contenu modifié')
  result = publish('1.1.0')
  assert.equal(result.status, 1, result.stderr)
  assert.match(result.stderr, /different content/)
  assert.equal(head(), first)
})
