import { api } from './api';

export const productService = {

  // GET /api/categories
  getCategories: async () => {
    const response = await api.get('/categories');
    return response.data?.data || [];
  },

  // GET /api/products
  getProducts: async () => {
    const response = await api.get('/products');
    return response.data?.data || [];
  },

  // GET /api/products/category/:categoryName
  getProductsByCategory: async (category) => {
    try {
      const response = await api.get(
        `/products/category/${encodeURIComponent(category)}`,
      );
      return response.data?.data || [];
    } catch (err) {
      if (err.response?.status === 404) return [];
      throw err;
    }
  },

  // GET /api/products/:id
  getProductById: async (id) => {
    const response = await api.get(`/products/${id}`);
    return response.data?.data;
  },

  // POST /api/products
  createProduct: async (productData) => {
    const payload = {
      name: productData.name.trim(),
      description: productData.description?.trim() || 'Sin descripción',
      price: Number(parseFloat(productData.price).toFixed(2)),
      stock: parseInt(productData.stock ?? 0, 10),
      imageUrl: productData.imageUrl?.trim() || 'https://picsum.photos/400/400',
      categoryId: parseInt(productData.categoryId, 10),
      brand: productData.brand?.trim() || 'NovaMarket',
    };

    const response = await api.post('/products', payload);
    return response.data?.data;
  },

  // PUT /api/products/:id
  updateProduct: async (id, productData) => {
    const payload = {
      name: productData.name.trim(),
      description: productData.description?.trim() || 'Sin descripción',
      price: Number(parseFloat(productData.price).toFixed(2)),
      stock: parseInt(productData.stock ?? 0, 10),
      imageUrl: productData.imageUrl?.trim() || 'https://picsum.photos/400/400',
      categoryId: parseInt(productData.categoryId, 10),
      brand: productData.brand?.trim() || 'NovaMarket',
    };

    const response = await api.put(`/products/${id}`, payload);
    return response.data?.data;
  },

  // DELETE /api/products/:id
  deleteProduct: async (id) => {
    const response = await api.delete(`/products/${id}`);
    return response.data?.data;
  },
};