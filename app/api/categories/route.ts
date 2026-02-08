import { NextResponse } from 'next/server';
import { categories } from '@/utils/mockData';

export async function GET() {
  return NextResponse.json(categories);
}
