const userRoutes = require('./routes/userRoutes');
const productRoutes = require('./routes/productRoutes');
const orderRoutes = require('./routes/orderRoutes');

function createApp() {
  return { routes: [...userRoutes, ...productRoutes, ...orderRoutes] };
}

module.exports = { createApp };
