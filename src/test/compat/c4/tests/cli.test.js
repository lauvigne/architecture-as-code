const test = require('node:test')
const assert = require('node:assert/strict')
const md = require('../c4-markdown')
const fs = require('node:fs')
const path = require('node:path')

const { spawnSync } = require('node:child_process')
const os = require('node:os')
const cli = path.join(__dirname, '../c4-cli.js')
for (const inPlace of [true, false])
  test(inPlace ? 'In-place publishing' : 'Publishing to a separate directory', async (t) => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'c4-test-'))
    t.after(() => fs.rmSync(dir, { recursive: true, force: true }))
    const out = inPlace ? dir : path.join(dir, 'dist')
    const args = inPlace ? ['--in-place'] : ['--out', out]
    function run(action, expected = 0) {
      const r = spawnSync(process.execPath, [cli, action, dir, ...args], { encoding: 'utf8' })
      assert.equal(r.status, expected, r.stderr)
      return r.stderr
    }
    const input =
      '---\nc4:\n  model: project.json\n---\n# Test\n\n~~~c4\n{"id":"local","title":"A --> B"}\n~~~\n\nFin.\n'
    const source = path.join(dir, 'note.md'),
      result = path.join(out, 'note.md')
    const file = path.join(out, 'assets', 'note--local.svg')
    const model = (label) =>
      fs.writeFileSync(path.join(dir, 'project.json'), JSON.stringify({ nodes: [{ id: 'a', label }] }))
    fs.writeFileSync(source, input)
    model('Avant')
    run('check', 1)
    assert.ok(!fs.existsSync(file))
    run('build')
    const copy = fs.readFileSync(result, 'utf8')
    assert.equal(copy.includes('<!-- c4\n'), inPlace)
    assert.ok(copy.endsWith('Fin.\n') && copy.includes('assets/note--local.svg'))
    if (!inPlace) assert.equal(fs.readFileSync(source, 'utf8'), input)
    const time = fs.statSync(file).mtimeMs
    run('build')
    assert.equal(fs.readFileSync(result, 'utf8'), copy)
    assert.equal(fs.statSync(file).mtimeMs, time)
    run('check')
    model('Après')
    assert.match(run('check', 1), /Stale.*#local/)
    assert.match(fs.readFileSync(file, 'utf8'), /Avant/)
    fs.unlinkSync(file)
    assert.match(run('check', 1), /Missing.*#local/)
    assert.ok(!fs.existsSync(file))
    run('build')
    run('check')
    assert.match(fs.readFileSync(file, 'utf8'), /Après/)
    fs.writeFileSync(path.join(dir, 'bad.md'), '~~~c4\nnon\n~~~')
    assert.match(run('build', 2), /bad.md.*Line 1/)
    assert.equal(fs.readFileSync(result, 'utf8'), copy)
  })
