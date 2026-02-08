import { apiService } from './api';
import { Product, Category, ApiResponse, FilterOptions } from '@/types';

export const productService = {
  async getProducts(filters?: FilterOptions, page = 1, limit = 12): Promise<ApiResponse<Product[]>> {
    return apiService.get('/products', { ...filters, page, limit });
  },

  async getProductBySlug(slug: string): Promise<Product> {
    return apiService.get(`/products/${slug}`);
  },

  async getFeaturedProducts(): Promise<Product[]> {
    return apiService.get('/products/featured');
  },

  async getCategories(): Promise<Category[]> {
    return apiService.get('/categories');
  },

  async getProductsByCategory(categorySlug: string, filters?: FilterOptions, page = 1, limit = 12): Promise<ApiResponse<Product[]>> {
    return apiService.get(`/categories/${categorySlug}/products`, { ...filters, page, limit });
  },
};
