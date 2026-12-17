const test = require('node:test');
const assert = require('node:assert/strict');
const UserService = require('../../src/services/userService');
const UserRepository = require('../../src/repositories/userRepository');
test('crea un usuario válido', () => {
  const service = new UserService(new UserRepository());
  assert.equal(service.create({ name: 'QA', email: 'qa@example.test' }).email, 'qa@example.test');
});
