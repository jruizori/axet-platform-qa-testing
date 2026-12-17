const test = require('node:test');
const assert = require('node:assert/strict');
const { app } = require('../../src');
test('la aplicación registra rutas de usuarios productos y pedidos', () => {
  assert.equal(app.routes.length, 6);
});
