const test = require('node:test')
const assert = require('node:assert/strict')

test('T02 — échec volontaire de la CI', () => {
  assert.fail('T02 : échec volontaire pour valider la CI sur pull request')
})
