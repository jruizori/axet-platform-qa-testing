const test = require('node:test');
const assert = require('node:assert/strict');
const { login } = require('../../src/services/authService');
test('rechaza credenciales vacías', () => {
  assert.throws(() => login('', ''), /obligatorios/);
});
