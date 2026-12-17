const test = require('node:test');
const assert = require('node:assert/strict');
const OrderService = require('../../src/services/orderService');
const OrderRepository = require('../../src/repositories/orderRepository');
test('rechaza líneas sin cantidad positiva', () => {
  const service = new OrderService(new OrderRepository());
  assert.throws(() => service.create({ userId: 'usr-1', items: [{ productId: 'prd-1', quantity: 0 }] }), /no válida/);
});
