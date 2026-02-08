import { Suspense } from 'react';
import { getFeaturedProducts } from '@/services/product';
import ProductGrid from '@/components/product/ProductGrid';
import CategoryCard from '@/components/common/CategoryCard';
import PromoBanner from '@/components/common/PromoBanner';
import { ProductGridSkeleton } from '@/components/common/ProductSkeleton';
import { categories } from '@/utils/mockData';

export const revalidate = 3600;

async function FeaturedProducts() {
  const products = await getFeaturedProducts();
  
  return (
    <section className="mb-12 sm:mb-16">
      <div className="flex items-center justify-between mb-6 sm:mb-8">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold dark:text-white">Featured Products</h2>
        <a href="/category/electronics" className="text-primary-600 dark:text-primary-400 hover:underline text-sm sm:text-base font-medium">
          View All
        </a>
      </div>
      <ProductGrid products={products} />
    </section>
  );
}

export default function HomePage() {
  return (
    <div className="min-h-screen pt-20 sm:pt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <PromoBanner />

        <section className="mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-6 sm:mb-8 dark:text-white">Shop by Category</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
            {categories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </section>

        <Suspense fallback={<ProductGridSkeleton />}>
          <FeaturedProducts />
        </Suspense>
      </div>
    </div>
  );
}
