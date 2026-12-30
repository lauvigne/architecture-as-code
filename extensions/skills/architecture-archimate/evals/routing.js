const assert = require('node:assert/strict')

const cases = {
  archimate: {
    prompt: 'Create an ArchiMate view showing how the Library Portal application component realizes the Book reservation application service. Put the model and view in architecture.md. Validate the document and save the rendered view as architecture.svg.',
    labels: ['Library Portal', 'Book reservation'],
    heading: '# Work with ArchiMate models and views',
  },
  c4: {
    prompt: 'Create a C4 system context diagram. A Reader uses the Library Portal to reserve books, and the portal requests confirmation emails from an external Notification service. Put the model and view in architecture.md. Validate the document and save the rendered view as architecture.svg.',
    labels: ['Reader', 'Library Portal', 'Notification service'],
    heading: '# Work with C4 models and views',
  },
}

function readEvents(trace) {
  return trace.trim().split(/\r?\n/).filter(Boolean).map(line => JSON.parse(line))
}

function codexTrace(trace) {
  const events = readEvents(trace)
  const calls = events.filter(event => event.type === 'item.completed' && event.item.type === 'command_execution')
    .map(({ item }) => ({
      command: item.command,
      output: item.aggregated_output,
      succeeded: item.exit_code === 0,
    }))
  return { calls, completed: events.some(event => event.type === 'turn.completed') }
}

function claudeTrace(trace) {
  const events = readEvents(trace)
  const calls = []
  const pending = new Map()
  for (const event of events) {
    for (const block of event.message?.content ?? []) {
      if (event.type === 'assistant' && block.type === 'tool_use') pending.set(block.id, block)
      if (event.type !== 'user' || block.type !== 'tool_result') continue
      const request = pending.get(block.tool_use_id)
      if (!request) continue
      const { name, input } = request
      calls.push({
        path: name === 'Read' ? input.file_path : undefined,
        command: name === 'Bash' ? input.command : undefined,
        skill: name === 'Skill' ? input.skill : undefined,
        output: typeof block.content === 'string' ? block.content : JSON.stringify(block.content),
        succeeded: !block.is_error,
      })
    }
  }
  const result = events.findLast(event => event.type === 'result')
  return { calls, completed: result?.subtype === 'success' && !result.is_error, response: result?.result }
}

function opencodeTrace(trace) {
  const events = readEvents(trace)
  const calls = events.filter(event => event.type === 'tool_use').map(({ part }) => {
    const { tool, state } = part
    const input = state.input ?? {}
    return {
      path: tool === 'read' ? (input.path ?? input.filePath) : undefined,
      command: tool === 'shell' || tool === 'bash' ? input.command : undefined,
      skill: tool === 'skill' ? (input.id ?? input.name) : undefined,
      output: state.output,
      succeeded: state.status === 'completed',
    }
  })
  return {
    calls,
    completed: events.some(event => event.type === 'step_finish') && !events.some(event => event.type === 'error'),
    response: events.filter(event => event.type === 'text').map(event => event.part.text).join('\n').trim(),
  }
}

function checkTrace({ calls, completed }, notation) {
  assert.ok(completed, 'The agent trace has no completed turn.')
  const successful = calls.filter(call => call.succeeded)
  const activated = successful.some(call => call.skill?.split(':').at(-1) === 'architecture-archimate') ||
    calls.some(call => call.output?.includes('# Model an architecture with ArchiMate or C4'))
  assert.ok(activated,
    'No read of the skill entry point was observed.')
  for (const [name, { heading }] of Object.entries(cases)) {
    const file = 'references/' + name + '.md'
    const guidePath = call => call.path?.replaceAll('\\', '/').endsWith(file)
    const guideOutput = call => call.output?.includes(heading)
    if (name === notation) {
      assert.ok(successful.some(guidePath) || calls.some(guideOutput), `No read of ${file} was observed.`)
    } else {
      assert.ok(!calls.some(call => guidePath(call) || guideOutput(call) || call.command?.includes(file)),
        `The trace accessed the unrelated workflow ${file}.`)
    }
  }
}

module.exports = { cases, codexTrace, claudeTrace, opencodeTrace, checkTrace }
