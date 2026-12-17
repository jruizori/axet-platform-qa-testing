function createUserController(service) {
  return { create: (body) => service.create(body), list: (role) => service.list(role) };
}
module.exports = createUserController;
