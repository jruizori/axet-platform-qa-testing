const User = require('../models/user');
class UserService {
  constructor(repository) { this.repository = repository; }
  create(input) {
    if (!input || !input.name || !input.email) throw new Error('Nombre y correo son obligatorios');
    if (input.name.trim().length < 2) throw new Error('Nombre demasiado corto');
    if (!/^\S+@\S+\.\S+$/.test(input.email)) throw new Error('Correo no válido');
    if (this.repository.findByEmail(input.email)) throw new Error('Correo duplicado');
    return this.repository.save(new User({ id: `usr-${Date.now()}`, ...input, email: input.email.toLowerCase() }));
  }
  list(role) { return this.repository.findAll().filter((user) => !role || user.role === role); }
}
module.exports = UserService;
