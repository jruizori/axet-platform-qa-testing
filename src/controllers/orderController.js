function createOrderController(service) {
  return { create: (body) => service.create(body), get: (id) => service.getById(id) };
}
module.exports = createOrderController;
