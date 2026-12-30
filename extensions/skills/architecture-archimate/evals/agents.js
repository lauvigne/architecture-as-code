const path = require('node:path')
const { codexTrace, claudeTrace, opencodeTrace } = require('./routing')

function withModel(args, model) {
  return model ? [...args, '--model', model] : args
}

const agents = {
  codex: {
    args({ fixture, prompt, response, model }) {
      const tracing = fixture.implicit ? ['--json', '--reasoning-summary', 'none', '--web-search', 'disabled'] : []
      return [...withModel([
        'exec', '-c', 'approval_policy="never"', '--ephemeral', '--ignore-user-config', '--no-read-memories',
        '--no-subagents', '--sandbox', 'workspace-write', '--add-dir', fixture.gitDirectory,
        '--color', 'never', '--output-last-message', response, ...tracing,
      ], model), prompt]
    },
    writesResponse: true,
    routing: { skillDirectory: '.agents/skills', readTrace: codexTrace },
  },
  claude: {
    args({ fixture, prompt, model }) {
      const skill = path.dirname(fixture.skill)
      const cli = path.join(skill, 'scripts', 'architecture-cli.js')
      const output = fixture.implicit ? ['--output-format', 'stream-json', '--verbose'] : ['--output-format', 'text']
      const tools = fixture.implicit ? 'Bash,Edit,Read,Write,Glob,Grep,Skill' : 'Bash,Edit,Read,Write,Glob,Grep'
      const localCli = path.relative(fixture.project, cli)
      const allowed = fixture.implicit ? ` Bash(node "${localCli}" *) Bash(node ${localCli} *)` : ''
      return [...withModel([
        '--print', ...output, '--no-session-persistence', '--restricted',
        '--permission-mode', 'acceptEdits', '--tools', tools,
        '--add-dir', skill, '--strict-mcp-config',
        '--allowedTools',
        `Bash(git status *) Bash(git diff *) Bash(git show *) Bash(git ls-files *) Bash(git add *) Bash(node "${cli}" *) Bash(node ${cli} *)${allowed}`,
      ], model), '--', prompt]
    },
    routing: { skillDirectory: '.claude/skills', readTrace: claudeTrace },
  },
  bob: {
    args({ prompt }) {
      const args = ['run', '--mode', 'agent', '--format', 'json', '--command-security', '--disable-mcp', '--disable-subagents']
      if (process.env.BOB_TEAM_ID) args.push('--team-id', process.env.BOB_TEAM_ID)
      return [...args, prompt]
    },
    decode(stdout) {
      const result = JSON.parse(stdout)
      if (result.status !== 'success') throw Error('Bob reported an unsuccessful session. See agent.stdout.')
      return result.last_message
    },
  },
  opencode: {
    args({ fixture, prompt, model }) {
      const tracing = fixture.implicit ? ['--format', 'json'] : []
      return [...withModel(['run', ...tracing], model), prompt]
    },
    routing: { skillDirectory: '.opencode/skills', readTrace: opencodeTrace },
  },
}

function selectAgent({ agent, command, arg = [], model }) {
  if (command) {
    if (agent) throw Error('Choose either --agent or --command.')
    return { command, model, args: () => arg, promptOnStdin: true }
  }
  if (arg.length) throw Error('--arg requires --command.')
  const name = agent ?? 'codex'
  if (!Object.hasOwn(agents, name)) {
    throw Error(`Unknown agent '${name}'. Choose ${Object.keys(agents).join(', ')} or use --command.`)
  }
  if (name === 'bob' && model) throw Error('Bob Shell selects its model through its own configuration.')
  return { command: name, model, ...agents[name] }
}

module.exports = { selectAgent }
