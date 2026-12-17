class Product {
  constructor({ id, name, sku, price, stock = 0 }) {
    this.id = id;
    this.name = name;
    this.sku = sku;
    this.price = price;
    this.stock = stock;
  }
}
module.exports = Product;
