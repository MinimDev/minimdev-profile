import type { Metadata } from 'next';
import ProductCatalogClient from '@/components/ProductCatalogClient';

export const metadata: Metadata = {
  title: 'Products',
  description:
    'Explore MinimDev open-source .NET 10 templates, Roslyn source-generated libraries, and self-hosted Dokploy blueprints.',
};

export default function ProductsPage() {
  return (
    <main className="max-w-6xl mx-auto px-6 py-14 space-y-10">
      <div className="space-y-3 max-w-3xl">
        <p className="text-xs font-medium text-blue-800">MinimDev Ecosystem</p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
          Products &amp; Developer Packages
        </h1>
        <p className="text-base text-slate-600 leading-relaxed">
          Every MinimDev product is designed around clean boundaries, minimal runtime dependencies,
          and clear documentation—ready for immediate use via NuGet, GitHub, or Docker.
        </p>
      </div>

      <ProductCatalogClient />
    </main>
  );
}
