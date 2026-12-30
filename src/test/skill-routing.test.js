const test = require('node:test')
const assert = require('node:assert/strict')
const { claudeTrace, opencodeTrace, checkTrace } = require('../../extensions/skills/architecture-archimate/evals/routing')

function claudeTool(id, name, input, isError = false) {
  return [
    { type: 'assistant', message: { content: [{ type: 'tool_use', id, name, input }] } },
    { type: 'user', message: { content: [{ type: 'tool_result', tool_use_id: id, is_error: isError }] } },
  ]
}

function opencodeTool(tool, input) {
  return { type: 'tool_use', part: { tool, state: { status: 'completed', input } } }
}

const jsonLines = events => events.map(event => JSON.stringify(event)).join('\n')

test('Claude routing requires the result of reading the guide', () => {
  const activation = claudeTool('skill', 'Skill', { skill: 'architecture-archimate' })
  const read = isError => claudeTool('guide', 'Read', { file_path: '/skill/references/archimate.md' }, isError)
  const result = { type: 'result', subtype: 'success', result: 'Done' }
  checkTrace(claudeTrace(jsonLines([...activation, ...read(false), result])), 'archimate')
  assert.throws(() => checkTrace(claudeTrace(jsonLines([...activation, ...read(true), result])), 'archimate'),
    /No read of references\/archimate\.md/)
})

test('OpenCode routing recognizes native skill and read calls and flags shell access to the other guide', () => {
  const events = [
    opencodeTool('skill', { id: 'architecture-archimate' }),
    opencodeTool('read', { path: '/skill/references/c4.md' }),
    { type: 'step_finish' },
  ]
  checkTrace(opencodeTrace(jsonLines(events)), 'c4')
  events.push(opencodeTool('shell', { command: 'cat references/archimate.md' }))
  assert.throws(() => checkTrace(opencodeTrace(jsonLines(events)), 'c4'), /unrelated workflow references\/archimate\.md/)
})
