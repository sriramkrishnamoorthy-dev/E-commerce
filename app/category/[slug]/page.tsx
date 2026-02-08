'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { Pagination, Breadcrumb } from 'antd';
import { HomeOutlined } from '@ant-design/icons';
import Link from 'next/link';
import ProductGrid from '@/components/product/ProductGrid';
import ProductFilters from '@/components/product/ProductFilters';
import { ProductGridSkeleton } from '@/components/common/ProductSkeleton';
import { Product, FilterOptions } from '@/types';

export default function CategoryPage() {
  const params = useParams();
  const slug = params.slug as string;
  
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [filters, setFilters] = useState<FilterOptions>({});

  useEffect(() => {
    loadProducts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug, page, filters]);

  const loadProducts = async () => {
    setLoading(true);
    try {
      const response = await fetch(`/api/categories/${slug}/products?page=${page}&limit=12&${new URLSearchParams(filters as any).toString()}`);
      const data = await response.json();
      setProducts(data.data);
      setTotal(data.meta?.total || 0);
    } catch (error) {
      console.error('Failed to load products:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (newFilters: FilterOptions) => {
    setFilters(newFilters);
    setPage(1);
  };

  const categoryName = slug.split('-').map(word => 
    word.charAt(0).toUpperCase() + word.slice(1)
  ).join(' ');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumb className="mb-6">
        <Breadcrumb.Item>
          <Link href="/">
            <HomeOutlined />
          </Link>
        </Breadcrumb.Item>
        <Breadcrumb.Item>{categoryName}</Breadcrumb.Item>
      </Breadcrumb>

      <h1 className="text-4xl font-bold mb-8">{categoryName}</h1>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <aside className="lg:col-span-1">
          <ProductFilters onFilterChange={handleFilterChange} />
        </aside>

        <div className="lg:col-span-3">
          {loading ? (
            <ProductGridSkeleton />
          ) : (
            <>
              <ProductGrid products={products} />
              {total > 12 && (
                <div className="flex justify-center mt-8">
                  <Pagination
                    current={page}
                    total={total}
                    pageSize={12}
                    onChange={setPage}
                    showSizeChanger={false}
                  />
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
