import { NextResponse } from 'next/server';
import { fetchProductLiveStats } from '@/lib/stats';

export async function GET(
  _request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const safeSlug = slug.replace(/[^a-z0-9-]/gi, '');
  const stats = await fetchProductLiveStats(safeSlug);

  if (!stats) {
    return NextResponse.json(
      { error: 'Product not found' },
      { status: 404 }
    );
  }

  return NextResponse.json(stats, {
    status: 200,
    headers: {
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
