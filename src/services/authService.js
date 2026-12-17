function login(email, password) {
  if (!email || !password) throw new Error('Credenciales obligatorias');
  return { token: 'qa-token-ficticio', email };
}
module.exports = { login };
