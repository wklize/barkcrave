// In-memory product catalog for BarkCrave.
// In a real app this would come from a database; here it's a simple array.

const products = [
  {
    id: 'pb-001',
    name: 'Peanut Butter Pupcakes',
    flavor: 'Peanut Butter',
    priceCents: 1299,
    sizeOz: 8,
    grainFree: true,
    tags: ['bestseller', 'soft', 'training'],
    description: 'Soft-baked peanut butter bites made with human-grade ingredients.',
    stock: 142,
    emoji: '🥜',
    color: '#d99a5b',
    rating: 4.8,
    reviews: 312
  },
  {
    id: 'pb-002',
    name: 'Salmon Crunch Bones',
    flavor: 'Salmon',
    priceCents: 1499,
    sizeOz: 10,
    grainFree: true,
    tags: ['omega-3', 'crunchy', 'skin-and-coat'],
    description: 'Crunchy salmon-based bones rich in omega-3 for a shiny coat.',
    stock: 87,
    emoji: '🐟',
    color: '#e08e6d',
    rating: 4.6,
    reviews: 188
  },
  {
    id: 'pb-003',
    name: 'Sweet Potato Chews',
    flavor: 'Sweet Potato',
    priceCents: 999,
    sizeOz: 6,
    grainFree: true,
    tags: ['single-ingredient', 'chewy', 'vegan'],
    description: 'A single-ingredient dehydrated sweet potato chew. Nothing else.',
    stock: 210,
    emoji: '🍠',
    color: '#c9743e',
    rating: 4.9,
    reviews: 421
  },
  {
    id: 'pb-004',
    name: 'Chicken & Pumpkin Biscuits',
    flavor: 'Chicken',
    priceCents: 1199,
    sizeOz: 12,
    grainFree: false,
    tags: ['bestseller', 'crunchy', 'digestion'],
    description: 'Oven-baked biscuits with free-range chicken and pumpkin for gentle digestion.',
    stock: 64,
    emoji: '🎃',
    color: '#e0a445',
    rating: 4.7,
    reviews: 254
  },
  {
    id: 'pb-005',
    name: 'Blueberry Yogurt Drops',
    flavor: 'Blueberry',
    priceCents: 899,
    sizeOz: 5,
    grainFree: true,
    tags: ['frozen', 'soft', 'antioxidant'],
    description: 'Frozen yogurt drops packed with antioxidant-rich blueberries.',
    stock: 0,
    emoji: '🫐',
    color: '#7b86c4',
    rating: 4.5,
    reviews: 97
  }
];

function getAllProducts() {
  return products;
}

function getProductById(id) {
  return products.find((p) => p.id === id);
}

module.exports = { products, getAllProducts, getProductById };
