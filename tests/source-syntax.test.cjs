const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
test('racing engine parses as JavaScript', () => {
  const source = fs.readFileSync(path.join(__dirname, '..', 'engine.js'), 'utf8');
  assert.doesNotThrow(() => new vm.Script(source));
});
