import { NextRequest, NextResponse } from 'next/server';
import { products } from '@/utils/mockData';

export async function GET(
  request: NextRequest,
  { params }: { params: { slug: string } }
) {
  const product = products.find(p => p.slug === params.slug);
  
  if (!product) {
    return NextResponse.json({ error: 'Product not found' }, { status: 404 });
  }

  return NextResponse.json(product);
}
