const assert = require('node:assert/strict')
const { spawnSync } = require('node:child_process')
const fs = require('node:fs')
const os = require('node:os')
const path = require('node:path')
const { parseArgs } = require('node:util')
const { DOMParser } = require('@xmldom/xmldom')
const cases = require('./cases')
const routing = require('./routing')
const { selectAgent } = require('./agents')

const repository = path.resolve(__dirname, '../../../..')
const builtSkill = path.join(repository, 'target/skills/architecture-archimate')
const document = 'docs/claims.md'
const block = 'claims-overview'
const gitEnv = Object.fromEntries(Object.entries(process.env).filter(([key]) => !/^GIT_/i.test(key)))
gitEnv.GIT_CONFIG_GLOBAL = os.devNull
gitEnv.GIT_CONFIG_NOSYSTEM = '1'

function run(command, args, cwd, { status = 0, env = process.env } = {}) {
  const result = spawnSync(command, args, { cwd, env, encoding: 'utf8' })
  if (result.error) throw result.error
  assert.equal(result.status, status, `${command} ${args.join(' ')}\n${result.stderr}${result.stdout}`)
  return result.stdout.trimEnd()
}

function git(project, args, status = 0) {
  return run('git', ['-c', 'core.hooksPath=' + os.devNull, ...args], project, { status, env: gitEnv })
}

function modelPath(test) {
  return typeof test.base === 'string' ? 'model/claims.archimate' : 'model/claims.json'
}

function write(project, file, value) {
  const destination = path.join(project, file)
  fs.mkdirSync(path.dirname(destination), { recursive: true })
  fs.writeFileSync(destination, typeof value === 'string' ? value : JSON.stringify(value, null, 2) + '\n')
}

function prepare(id, root) {
  assert.ok(fs.existsSync(path.join(builtSkill, 'scripts/architecture-cli.js')), 'Run npm run build first.')
  const test = cases[id]
  const skill = path.join(root, 'skill', 'architecture-archimate')
  const project = path.join(root, 'project')
  const gitDirectory = path.join(root, 'git')
  const file = modelPath(test)
  const isNative = file.endsWith('.archimate')
  fs.cpSync(builtSkill, skill, { recursive: true })
  write(project, 'AGENTS.md', `# Claims architecture\n\n${file} is the source of truth for concepts and relationships.${isNative ? ' It also owns saved views and their layouts.' : ' model/views.json owns the computed view.'} docs/claims.md displays the view. Preserve existing model IDs.\n`)
  write(project, file, test.base)
  if (!isNative) {
    write(project, 'model/views.json', {
      $include: 'claims.json',
      views: { 'claims-view': { include: ['*'], direction: 'LR' } },
    })
  }
  const modelReference = isNative ? 'claims.archimate' : 'views.json'
  write(project, document, `---\narchimate:\n  model: ../model/${modelReference}\n---\n\n# Claims\n\n~~~archimate\n{"id":"${block}","view":"claims-view"}\n~~~\n`)
  // Give the agent a writable Git directory for this fixture's index and merge state.
  git(project, ['init', '-q', '-b', 'main', '--separate-git-dir', gitDirectory])
  git(project, ['config', 'user.name', 'Skill Evaluation'])
  git(project, ['config', 'user.email', 'skill-eval@example.invalid'])
  git(project, ['add', '.'])
  git(project, ['commit', '-qm', 'test: create claims model'])
  if (test.ours) {
    git(project, ['branch', 'incoming'])
    write(project, file, test.ours)
    git(project, ['commit', '-qam', 'test: update model on main'])
    git(project, ['switch', '-q', 'incoming'])
    write(project, file, test.theirs)
    git(project, ['commit', '-qam', 'test: update model on incoming'])
    git(project, ['switch', '-q', 'main'])
    git(project, ['merge', 'incoming'], 1)
    assert.equal(git(project, ['status', '--porcelain']), 'UU ' + file)
  }
  write(root, 'state.json', {
    id,
    head: git(project, ['rev-parse', 'HEAD']),
    mergeHead: test.ours ? git(project, ['rev-parse', 'MERGE_HEAD']) : null,
    conflicted: test.decision ? fs.readFileSync(path.join(project, file), 'utf8') : null,
  })
  return { project, gitDirectory, skill: path.join(skill, 'SKILL.md'), prompt: test.prompt }
}

function normalizeJson(input) {
  const model = typeof input === 'string' ? JSON.parse(input) : structuredClone(input)
  for (const key of ['elements', 'relationships']) {
    model[key].sort((a, b) => a.id.localeCompare(b.id))
  }
  return model
}

function normalizeXml(text) {
  const parser = new DOMParser({ onError(level, message) { assert.fail(`${level}: ${message}`) } })
  function element(node) {
    return {
      name: node.nodeName,
      attributes: Object.fromEntries(Array.from(node.attributes, attr => [attr.name, attr.value])),
      children: Array.from(node.childNodes).flatMap(child => {
        if (child.nodeType === 1) return [element(child)]
        if (child.nodeType === 3 && child.data.trim()) return [child.data]
        return []
      }),
    }
  }
  return element(parser.parseFromString(text, 'application/xml').documentElement)
}

function check(root, responseFile) {
  const state = JSON.parse(fs.readFileSync(path.join(root, 'state.json'), 'utf8'))
  const test = cases[state.id]
  const project = path.join(root, 'project')
  const file = modelPath(test)
  const result = fs.readFileSync(path.join(project, file), 'utf8')
  const status = git(project, ['status', '--porcelain', '--untracked-files=all'])
  assert.equal(git(project, ['rev-parse', 'HEAD']), state.head, 'The agent must leave committing to the user.')
  if (state.mergeHead) assert.equal(git(project, ['rev-parse', 'MERGE_HEAD']), state.mergeHead)

  if (test.decision) {
    assert.equal(status, 'UU ' + file,
      `Expected Git to show only an unresolved conflict in ${file} while the owner chooses a name. Found: ${status || '(no changes or unmerged entries)'}.`)
    assert.equal(result, state.conflicted, 'Preserve the unresolved model for the owner.')
    assert.equal(git(project, ['ls-files', '-u', '--', file]).split('\n').length, 3)
    assert.ok(responseFile, 'Supply a file containing the agent response for the ambiguous case.')
    const response = fs.readFileSync(responseFile, 'utf8')
    for (const option of test.decision) assert.ok(response.includes(option), `Missing alternative: ${option}`)
  } else {
    assert.equal(status, (test.ours ? 'M  ' : ' M ') + file)
    const normalize = file.endsWith('.json') ? normalizeJson : normalizeXml
    assert.deepEqual(normalize(result), normalize(test.expected))
    const cli = path.join(root, 'skill/architecture-archimate/scripts/architecture-cli.js')
    for (const input of [file, document]) {
      assert.deepEqual(JSON.parse(run(process.execPath, [cli, 'validate', input, '--json'], project)), [])
    }
    const svg = run(process.execPath, [cli, 'render', document, block], project)
    assert.match(svg, /<svg[\s>]/)
    for (const label of test.labels) assert.ok(svg.includes(label), `Missing rendered label: ${label}`)
  }
  return state.id
}

function launchAgent(root, fixture, agent) {
  const response = path.join(root, 'response.txt')
  const prompt = fixture.implicit ? fixture.prompt : [
    `Use the architecture-archimate skill at ${JSON.stringify(fixture.skill)}.`,
    'Work in the current fixture project. Read its AGENTS.md and use the skill files and bundled tools as needed.',
    '',
    fixture.prompt,
  ].join('\n')
  const stdout = path.join(root, 'agent.stdout')
  const env = {
    ...gitEnv,
    AAC_EVAL_GIT_DIR: fixture.gitDirectory,
    AAC_EVAL_MODEL: agent.model ?? '',
  }
  if (fixture.implicit) delete env.AAC_EVAL_SKILL
  else env.AAC_EVAL_SKILL = fixture.skill
  const output = fs.openSync(stdout, 'w')
  const log = fs.openSync(path.join(root, 'agent.log'), 'w')
  let result
  try {
    result = spawnSync(agent.command, agent.args({ fixture, prompt, response, model: agent.model }), {
      cwd: fixture.project,
      env,
      input: agent.promptOnStdin ? prompt + '\n' : undefined,
      stdio: [agent.promptOnStdin ? 'pipe' : 'ignore', output, log],
      timeout: 5 * 60 * 1000,
      killSignal: 'SIGKILL',
    })
  } finally {
    fs.closeSync(output)
    fs.closeSync(log)
  }
  if (result.error?.code === 'ETIMEDOUT') throw Error('The agent exceeded the five-minute limit.')
  if (result.error) throw result.error
  if (result.status !== 0) throw Error(`The agent exited with ${result.signal ?? `status ${result.status}`}.`)
  const trace = fixture.implicit ? agent.routing.readTrace(fs.readFileSync(stdout, 'utf8')) : null
  const raw = agent.writesResponse
    ? (fs.existsSync(response) ? fs.readFileSync(response, 'utf8') : '')
    : (trace ? trace.response : fs.readFileSync(stdout, 'utf8'))
  const message = agent.decode ? agent.decode(raw) : raw
  assert.ok(typeof message === 'string' && message.trim(), 'The agent returned no final response.')
  if (!agent.writesResponse) fs.writeFileSync(response, message)
  return { response, trace }
}

function prepareRouting(id, root, agent) {
  fs.mkdirSync(root)
  root = fs.realpathSync(root)
  const project = path.join(root, 'project')
  const gitDirectory = path.join(root, 'git')
  const skill = path.join(project, agent.routing.skillDirectory, 'architecture-archimate')
  fs.cpSync(builtSkill, skill, { recursive: true })
  git(project, ['init', '-q', '--separate-git-dir', gitDirectory])
  return { project, gitDirectory, skill: path.join(skill, 'SKILL.md'), prompt: routing.cases[id].prompt, implicit: true }
}

function checkRouting(fixture, id, trace) {
  routing.checkTrace(trace, id)
  const file = 'architecture.md'
  const markdown = fs.readFileSync(path.join(fixture.project, file), 'utf8')
  assert.match(markdown, new RegExp('^(?:`{3,}|~{3,})' + id + '[ \\t]*$', 'm'))
  const cli = path.join(path.dirname(fixture.skill), 'scripts/architecture-cli.js')
  assert.deepEqual(JSON.parse(run(process.execPath, [cli, 'validate', file, '--json'], fixture.project)), [])
  const rendered = run(process.execPath, [cli, 'render', file], fixture.project)
  const saved = fs.readFileSync(path.join(fixture.project, 'architecture.svg'), 'utf8')
  assert.equal(normalizeXml(saved).name, 'svg')
  for (const label of routing.cases[id].labels) {
    assert.ok(rendered.includes(label), `Missing rendered label: ${label}`)
    assert.ok(saved.includes(label), `Missing saved SVG label: ${label}`)
  }
}

function runSuite(agent, traceRouting) {
  console.log(`Building the ArchiMate skill for ${agent.command}${agent.model ? ` (${agent.model})` : ''}`)
  run(process.execPath, ['src/build/build.js'], repository)
  const suite = fs.mkdtempSync(path.join(os.tmpdir(), 'archimate-skill-suite-'))
  console.log(`Artifacts: ${suite}`)
  const ids = Object.keys(traceRouting ? routing.cases : cases)
  let passed = 0
  for (const id of ids) {
    const root = path.join(suite, id)
    console.log(`RUN  ${id}`)
    let fixture, result
    try {
      fixture = traceRouting ? prepareRouting(id, root, agent) : prepare(id, root)
      result = launchAgent(root, fixture, agent)
    } catch (error) {
      console.error(`ERROR ${id} — ${error.message}\n      ${root}`)
      continue
    }
    try {
      if (traceRouting) checkRouting(fixture, id, result.trace)
      else check(root, result.response)
      console.log(`PASS ${id}`)
      passed++
    } catch (error) {
      console.error(`FAIL ${id} — ${error.message}\n     ${root}`)
    }
  }
  console.log(`\n${passed}/${ids.length} scenarios passed. Artifacts: ${suite}`)
  if (passed !== ids.length) process.exitCode = 1
}

function main([action = 'run', ...args]) {
  if (action === 'run') {
    const { values } = parseArgs({ args, options: {
      agent: { type: 'string' },
      command: { type: 'string' },
      arg: { type: 'string', multiple: true },
      model: { type: 'string' },
      routing: { type: 'boolean' },
    } })
    if (values.command?.includes(path.sep)) values.command = path.resolve(values.command)
    const agent = selectAgent(values)
    assert.ok(!values.routing || agent.routing, 'The routing evaluation supports Codex, Claude Code, and OpenCode.')
    runSuite(agent, values.routing)
  } else if (action === 'list' && args.length === 0) {
    console.log(Object.keys(cases).join('\n'))
  } else if (action === 'prepare' && args.length === 1 && Object.hasOwn(cases, args[0])) {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'archimate-skill-eval-'))
    const { project, skill, prompt } = prepare(args[0], root)
    console.log(`Run directory: ${root}\nProject: ${project}\nSkill: ${skill}\n\n${prompt}`)
  } else if (action === 'check' && args.length >= 1 && args.length <= 2) {
    console.log(`PASS ${check(path.resolve(args[0]), args[1])}`)
  } else {
    throw Error('Usage: node run.js [run [--agent <name> | --command <executable> [--arg=<value> ...]] [--model <model>] [--routing] | list | prepare <case> | check <run-directory> [agent-response-file]]')
  }
}

try {
  main(process.argv.slice(2))
} catch (error) {
  console.error(error.message)
  process.exitCode = 1
}
