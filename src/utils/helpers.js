export function getUniqueBrands(products) {
  const brands = products.map((p) => p.brand).filter(Boolean);
  return [...new Set(brands)].sort();
}

export function formatPrice(price) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(price);
}
