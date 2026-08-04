export function filterProducts(products, filters) {
  return products.filter((product) => {
    const { minPrice, maxPrice, brands } = filters;

    const price = product.price;
    if (minPrice && price < Number(minPrice)) return false;
    if (maxPrice && price > Number(maxPrice)) return false;

    if (brands.length > 0 && !brands.includes(product.brand)) return false;

    return true;
  });
}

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
