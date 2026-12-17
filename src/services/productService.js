const Product = require('../models/product');
class ProductService {
  constructor(repository) { this.repository = repository; }
  create(input) {
    if (!input.name || !input.sku || input.price < 0) throw new Error('Producto no válido');
    if (this.repository.findBySku(input.sku)) throw new Error('SKU duplicado');
    return this.repository.save(new Product({ id: `prd-${Date.now()}`, ...input }));
  }
  list() { return this.repository.findAll(); }
}
module.exports = ProductService;
