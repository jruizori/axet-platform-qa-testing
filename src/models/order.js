class Order {
  constructor({ id, userId, items = [], status = 'pending' }) {
    this.id = id;
    this.userId = userId;
    this.items = items;
    this.status = status;
  }
}
module.exports = Order;
