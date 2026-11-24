import type { Metadata } from 'next';
import ProductCatalogClient from '@/components/ProductCatalogClient';

export const metadata: Metadata = {
  title: 'Products',
  description:
    'Explore MinimDev open-source .NET 10 Clean Architecture template and the ArchStudio desktop CQRS code scaffolder.',
};

export default function ProductsPage() {
  return (
    <main className="max-w-6xl mx-auto px-6 py-14 space-y-10">
      <div className="space-y-3 max-w-3xl">
        <p className="text-xs font-medium text-blue-800">MinimDev Ecosystem</p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
          Products &amp; Developer Tooling
        </h1>
        <p className="text-base text-slate-600 leading-relaxed">
          Open-source .NET 10 architecture templates and desktop code-scaffolding tools built
          around strict Clean Architecture boundaries, MIT licensing, and clear documentation.
        </p>
      </div>

      <ProductCatalogClient />
    </main>
  );
}
