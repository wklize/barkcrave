// Order routes: create an order and look one up.
// Orders are stored in memory for the lifetime of the process.

const express = require('express');
const { buildOrderSummary } = require('../lib/cart');

const router = express.Router();

const orders = new Map();
let nextOrderNumber = 1001;

// POST /api/orders  -> create an order from { items: [{ productId, quantity }] }
router.post('/', (req, res) => {
  const items = req.body && req.body.items;
  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: 'An order must include at least one item.' });
  }

  let summary;
  try {
    summary = buildOrderSummary(items);
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }

  const id = `ord-${nextOrderNumber++}`;
  const order = {
    id,
    status: 'confirmed',
    createdAt: new Date().toISOString(),
    ...summary
  };
  orders.set(id, order);

  res.status(201).json(order);
});

// GET /api/orders/:id  -> look up an order.
router.get('/:id', (req, res) => {
  const order = orders.get(req.params.id);
  if (!order) {
    return res.status(404).json({ error: 'Order not found' });
  }
  res.json(order);
});

module.exports = router;
