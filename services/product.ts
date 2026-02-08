import { products } from '@/utils/mockData';

export const revalidate = 3600;

export async function getFeaturedProducts() {
  return products.filter(p => p.featured);
}
