import { NextResponse } from 'next/server';
import { products } from '@/utils/mockData';

export async function GET() {
  const featured = products.filter(p => p.featured);
  return NextResponse.json(featured);
}
