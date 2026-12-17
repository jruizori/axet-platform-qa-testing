function createProductController(service) {
  return { create: (body) => service.create(body), list: () => service.list() };
}
module.exports = createProductController;
