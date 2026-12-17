const Order = require('../models/order');
class OrderService {
  constructor(repository) { this.repository = repository; }
  create(input) {
    if (!input.userId || !Array.isArray(input.items) || input.items.length === 0) throw new Error('Pedido sin líneas');
    if (input.items.some((item) => !item.productId || !Number.isInteger(item.quantity) || item.quantity < 1)) throw new Error('Línea de pedido no válida');
    return this.repository.save(new Order({ id: `ord-${Date.now()}`, ...input }));
  }
  getById(id) { return this.repository.findById(id); }
}
module.exports = OrderService;
