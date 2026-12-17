class UserRepository {
  constructor(seed = []) { this.users = [...seed]; }
  findByEmail(email) { return this.users.find((user) => user.email === email); }
  findAll() { return [...this.users]; }
  save(user) { this.users.push(user); return user; }
}
module.exports = UserRepository;
