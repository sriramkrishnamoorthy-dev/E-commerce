import { NextRequest, NextResponse } from 'next/server';
import { products } from '@/utils/mockData';

export async function GET(
  request: NextRequest,
  { params }: { params: { slug: string } }
) {
  const searchParams = request.nextUrl.searchParams;
  const page = parseInt(searchParams.get('page') || '1');
  const limit = parseInt(searchParams.get('limit') || '12');

  const filtered = products.filter(p => p.categorySlug === params.slug);
  
  const total = filtered.length;
  const totalPages = Math.ceil(total / limit);
  const start = (page - 1) * limit;
  const paginatedProducts = filtered.slice(start, start + limit);

  return NextResponse.json({
    data: paginatedProducts,
    meta: { page, limit, total, totalPages },
  });
}
