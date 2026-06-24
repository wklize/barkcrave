// Storefront script: fetch products from the API, render them, and run a simple cart.

var cartCount = 0;

function formatPrice(cents) {
  return '$' + (cents / 100).toFixed(2);
}

function starsFor(rating, reviews) {
  var full = Math.round(rating);
  var s = '';
  for (var i = 0; i < 5; i++) { s += i < full ? '★' : '☆'; }
  return s + ' <small>' + rating.toFixed(1) + ' (' + reviews + ')</small>';
}

function isBestseller(product) {
  return product.tags && product.tags.indexOf('bestseller') !== -1;
}

function renderProducts(products) {
  var grid = document.getElementById('product-grid');
  grid.innerHTML = '';

  products.forEach(function (p) {
    var soldOut = p.stock <= 0;
    var card = document.createElement('div');
    card.className = 'card';
    card.innerHTML =
      '<div class="card-img" style="background:' + (p.color || '#f3e8d6') + '22">' +
        (isBestseller(p) ? '<span class="badge">Bestseller</span>' : '') +
        '<span>' + (p.emoji || '🦴') + '</span>' +
      '</div>' +
      '<div class="card-body">' +
        '<span class="flavor">' + p.flavor + '</span>' +
        '<h3>' + p.name + '</h3>' +
        '<div class="stars">' + starsFor(p.rating || 4.5, p.reviews || 0) + '</div>' +
        '<p class="desc">' + p.description + '</p>' +
        '<div class="card-foot">' +
          '<span class="price">' + formatPrice(p.priceCents) + '</span>' +
          (soldOut
            ? '<span class="out">Sold out</span>'
            : '<button class="add-btn" data-id="' + p.id + '">Add</button>') +
        '</div>' +
      '</div>';
    grid.appendChild(card);
  });

  // Wire up the Add buttons.
  var buttons = grid.querySelectorAll('.add-btn');
  for (var i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener('click', function () {
      cartCount += 1;
      document.getElementById('cart-count').textContent = cartCount;
      this.textContent = 'Added ✓';
      var btn = this;
      setTimeout(function () { btn.textContent = 'Add'; }, 1000);
    });
  }
}

fetch('/api/products')
  .then(function (res) { return res.json(); })
  .then(function (data) { renderProducts(data.products); })
  .catch(function () {
    document.getElementById('product-grid').innerHTML =
      '<p>Could not load products. Is the server running?</p>';
  });
