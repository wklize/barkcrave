// Product catalog routes.

const express = require('express');
const { getAllProducts, getProductById } = require('../data/products');

const router = express.Router();

// GET /api/products  -> list all products, with optional ?flavor= and ?inStock=true filters.
router.get('/', (req, res) => {
  let results = getAllProducts();

  if (req.query.flavor) {
    const flavor = String(req.query.flavor).toLowerCase();
    results = results.filter((p) => p.flavor.toLowerCase() === flavor);
  }

  if (req.query.inStock === 'true') {
    results = results.filter((p) => p.stock > 0);
  }

  res.json({ count: results.length, products: results });
});

// GET /api/products/:id  -> single product.
router.get('/:id', (req, res) => {
  const product = getProductById(req.params.id);
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }
  res.json(product);
});

module.exports = router;
