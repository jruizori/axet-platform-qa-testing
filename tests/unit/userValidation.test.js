const test = require('node:test');
const assert = require('node:assert/strict');
const UserService = require('../../src/services/userService');
const UserRepository = require('../../src/repositories/userRepository');
test('rechaza nombres de un carácter', () => {
  const service = new UserService(new UserRepository());
  assert.throws(() => service.create({ name: 'A', email: 'a@example.test' }), /demasiado corto/);
});
