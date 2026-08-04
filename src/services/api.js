const BASE_URL = 'https://dummyjson.com';

export const api = {
  async getProducts({ limit = 12, skip = 0, category = null, search = null }) {
    if (search) {
      const response = await fetch(
        `${BASE_URL}/products/search?q=${encodeURIComponent(search)}&limit=${limit}&skip=${skip}`
      );
      if (!response.ok) throw new Error('Failed to search products');
      return response.json();
    }

    let url = category
      ? `${BASE_URL}/products/category/${category}?limit=${limit}&skip=${skip}`
      : `${BASE_URL}/products?limit=${limit}&skip=${skip}`;

    const response = await fetch(url);
    if (!response.ok) throw new Error('Failed to fetch products');
    return response.json();
  },

  async getAllProducts() {
    const response = await fetch(`${BASE_URL}/products?limit=0`);
    if (!response.ok) throw new Error('Failed to fetch products');
    return response.json();
  },

  async getCategories() {
    const response = await fetch(`${BASE_URL}/products/categories`);
    if (!response.ok) throw new Error('Failed to fetch categories');
    return response.json();
  },

  async getProductById(id) {
    const response = await fetch(`${BASE_URL}/products/${id}`);
    if (!response.ok) throw new Error('Failed to fetch product');
    return response.json();
  },
};
