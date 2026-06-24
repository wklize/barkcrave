// Cart logic: compute totals and apply simple promotions.

const { getProductById } = require('../data/products');

// Orders of $50 or more get 10% off. Free shipping over $35.
const BULK_DISCOUNT_THRESHOLD_CENTS = 5000;
const BULK_DISCOUNT_RATE = 0.1;
const FREE_SHIPPING_THRESHOLD_CENTS = 3500;
const FLAT_SHIPPING_CENTS = 599;

// items: [{ productId, quantity }]
function buildOrderSummary(items) {
  const lineItems = [];
  let subtotalCents = 0;

  items.forEach((item) => {
    const product = getProductById(item.productId);
    if (!product) {
      throw new Error(`Unknown product: ${item.productId}`);
    }
    const quantity = Number(item.quantity) || 1;
    const lineTotal = product.priceCents * quantity;
    subtotalCents += lineTotal;
    lineItems.push({
      productId: product.id,
      name: product.name,
      quantity,
      unitPriceCents: product.priceCents,
      lineTotalCents: lineTotal
    });
  });

  const discountCents =
    subtotalCents >= BULK_DISCOUNT_THRESHOLD_CENTS
      ? Math.round(subtotalCents * BULK_DISCOUNT_RATE)
      : 0;

  const discountedSubtotal = subtotalCents - discountCents;

  const shippingCents =
    discountedSubtotal >= FREE_SHIPPING_THRESHOLD_CENTS ? 0 : FLAT_SHIPPING_CENTS;

  const totalCents = discountedSubtotal + shippingCents;

  return {
    lineItems,
    subtotalCents,
    discountCents,
    shippingCents,
    totalCents
  };
}

module.exports = { buildOrderSummary };
