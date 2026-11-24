import { NextResponse } from 'next/server';
import { buildSearchIndex } from '@/lib/docs';

export async function GET() {
  const items = buildSearchIndex();
  return NextResponse.json(
    { items },
    {
      status: 200,
      headers: {
        'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
      },
    }
  );
}
