class User {
  constructor({ id, name, email, role = 'customer', active = true }) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.role = role;
    this.active = active;
  }
}
module.exports = User;
