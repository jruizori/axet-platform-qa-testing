class OrderRepository {
  constructor(seed = []) { this.orders = [...seed]; }
  findById(id) { return this.orders.find((order) => order.id === id); }
  findAll() { return [...this.orders]; }
  save(order) { this.orders.push(order); return order; }
}
module.exports = OrderRepository;
