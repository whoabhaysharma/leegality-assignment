const BASE_URL = 'https://dummyjson.com';

export const api = {
  async getProducts({ limit = 12, skip = 0, category = null, search = null }) {
    if (search) {
      const res = await fetch(
        `${BASE_URL}/products/search?q=${encodeURIComponent(search)}&limit=${limit}&skip=${skip}`
      );
      if (!res.ok) throw new Error('Search failed');
      return res.json();
    }

    const url = category
      ? `${BASE_URL}/products/category/${category}?limit=${limit}&skip=${skip}`
      : `${BASE_URL}/products?limit=${limit}&skip=${skip}`;

    const res = await fetch(url);
    if (!res.ok) throw new Error('Could not load products');
    return res.json();
  },

  async getCategories() {
    const res = await fetch(`${BASE_URL}/products/categories`);
    if (!res.ok) throw new Error('Could not load categories');
    return res.json();
  },

  async getProductById(id) {
    const res = await fetch(`${BASE_URL}/products/${id}`);
    if (!res.ok) throw new Error('Product not found');
    return res.json();
  },
};
