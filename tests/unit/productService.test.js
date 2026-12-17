const test = require('node:test');
const assert = require('node:assert/strict');
const ProductService = require('../../src/services/productService');
const ProductRepository = require('../../src/repositories/productRepository');
test('filtra productos sin stock', () => {
  const service = new ProductService(new ProductRepository([{ sku: 'A', stock: 1 }, { sku: 'B', stock: 0 }]));
  assert.equal(service.list(true).length, 1);
});
