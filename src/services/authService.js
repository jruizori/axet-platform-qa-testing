function login(email, password) {
  if (!email || !password) throw new Error('Correo y contraseña son obligatorios');
  if (!/^\S+@\S+\.\S+$/.test(email)) throw new Error('Correo de acceso no válido');
  return { token: 'qa-token-ficticio', email: email.toLowerCase() };
}
module.exports = { login };
