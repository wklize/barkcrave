// Storefront script: fetch products from the API and render them as cards.

function formatPrice(cents) {
  return '$' + (cents / 100).toFixed(2);
}

function renderProducts(products) {
  const grid = document.getElementById('product-grid');
  grid.innerHTML = '';

  products.forEach(function (p) {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML =
      '<span class="flavor">' + p.flavor + '</span>' +
      '<h3>' + p.name + '</h3>' +
      '<div class="price">' + formatPrice(p.priceCents) + '</div>' +
      '<p class="desc">' + p.description + '</p>' +
      (p.stock > 0 ? '' : '<p class="out">Out of stock</p>');
    grid.appendChild(card);
  });
}

fetch('/api/products')
  .then(function (res) { return res.json(); })
  .then(function (data) { renderProducts(data.products); })
  .catch(function () {
    document.getElementById('product-grid').innerHTML =
      '<p>Could not load products. Is the server running?</p>';
  });
