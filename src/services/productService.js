import api from "../api/axios";

export const productService = {
  // Get all products
  getAllProducts: async () => {
    try {
      const response = await api.get("/products");
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || "Failed to fetch products";
    }
  },

  // Get single product by ID
  getProductById: async (id) => {
    try {
      const response = await api.get(`/products/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || "Failed to fetch product";
    }
  },

  // Create product
  createProduct: async (productData) => {
    try {
      const response = await api.post("/products", productData);
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || "Failed to create product";
    }
  },

  // Update product (PATCH - for price and stock_quantity only)
  updateProduct: async (id, productData) => {
    try {
      const response = await api.patch(`/products/${id}`, productData);
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || "Failed to update product";
    }
  },

  // Delete product
  deleteProduct: async (id) => {
    try {
      const response = await api.delete(`/products/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || "Failed to delete product";
    }
  },
};
