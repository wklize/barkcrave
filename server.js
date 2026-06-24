// BarkCrave — application entry point.
// Starts an Express server that serves the JSON API and the static storefront.

const path = require('path');
const express = require('express');

const productRoutes = require('./src/routes/products');
const orderRoutes = require('./src/routes/orders');

const app = express();
const PORT = process.env.PORT || 3000;

// Parse JSON request bodies.
app.use(express.json());

// Serve the static storefront from /public.
app.use(express.static(path.join(__dirname, 'public')));

// API routes.
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);

// Simple health check.
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'barkcrave', time: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`BarkCrave is running at http://localhost:${PORT}`);
});

module.exports = app;
