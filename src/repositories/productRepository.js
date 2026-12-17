class ProductRepository {
  constructor(seed = []) { this.products = [...seed]; }
  findBySku(sku) { return this.products.find((product) => product.sku === sku); }
  findAll() { return [...this.products]; }
  save(product) { this.products.push(product); return product; }
}
module.exports = ProductRepository;
