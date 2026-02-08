import { NextRequest, NextResponse } from 'next/server';
import { products } from '@/utils/mockData';
import { FilterOptions } from '@/types';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  
  const category = searchParams.get('category');
  const minPrice = searchParams.get('minPrice');
  const maxPrice = searchParams.get('maxPrice');
  const minRating = searchParams.get('minRating');
  const sortBy = searchParams.get('sortBy') as FilterOptions['sortBy'];
  const page = parseInt(searchParams.get('page') || '1');
  const limit = parseInt(searchParams.get('limit') || '12');

  let filtered = [...products];

  if (category) {
    filtered = filtered.filter(p => p.categorySlug === category);
  }

  if (minPrice) {
    filtered = filtered.filter(p => p.price >= parseFloat(minPrice));
  }

  if (maxPrice) {
    filtered = filtered.filter(p => p.price <= parseFloat(maxPrice));
  }

  if (minRating) {
    filtered = filtered.filter(p => p.rating >= parseFloat(minRating));
  }

  switch (sortBy) {
    case 'price-asc':
      filtered.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      filtered.sort((a, b) => b.price - a.price);
      break;
    case 'popularity':
      filtered.sort((a, b) => b.reviewCount - a.reviewCount);
      break;
    case 'newest':
      filtered.reverse();
      break;
  }

  const total = filtered.length;
  const totalPages = Math.ceil(total / limit);
  const start = (page - 1) * limit;
  const end = start + limit;
  const paginatedProducts = filtered.slice(start, end);

  return NextResponse.json({
    data: paginatedProducts,
    meta: {
      page,
      limit,
      total,
      totalPages,
    },
  });
}
