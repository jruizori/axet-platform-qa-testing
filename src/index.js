const { createApp } = require('./app');
const settings = require('./config/settings.json');

const app = createApp();

if (require.main === module) {
  console.log(`QA Commerce Sandbox listo en modo ${settings.environment}`);
  console.log(`Rutas disponibles: ${app.routes.length}`);
}

module.exports = { app };
