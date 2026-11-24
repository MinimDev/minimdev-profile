import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, Layers } from 'lucide-react';
import { PRODUCTS, getProductBySlug } from '@/lib/products';
import LiveStatsStrip from '@/components/LiveStatsStrip';
import QuickCopyCommand from '@/components/QuickCopyCommand';
import CliGenerator from '@/components/CliGenerator';

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: 'Product Not Found' };

  return {
    title: product.name,
    description: product.tagline,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <main className="max-w-6xl mx-auto px-6 py-12 space-y-14">
      <div className="space-y-6">
        <Link
          href="/products"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>All Products</span>
        </Link>

        <div className="space-y-4 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span
              className={
                product.status === 'Stable'
                  ? 'text-emerald-700 font-medium'
                  : product.status === 'In Progress'
                    ? 'text-amber-700 font-medium'
                    : 'text-slate-500 font-medium'
              }
            >
              {product.status}
            </span>
            <span aria-hidden="true">·</span>
            <span>{product.category}</span>
            <span aria-hidden="true">·</span>
            <span>{product.ecosystem}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">
              {/^\d/.test(product.version)
                ? `v${product.version}`
                : product.version}
            </span>
            <span aria-hidden="true">·</span>
            <span>{product.license} License</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 break-words">
            {product.name}
          </h1>

          <p className="text-base text-slate-600 leading-relaxed">
            {product.description}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {product.hasDocs && product.defaultDocSlug && (
              <Link
                href={`/docs/${product.slug}/${product.defaultDocSlug}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-blue-800 hover:bg-blue-900 rounded-lg transition-colors whitespace-nowrap"
              >
                <BookOpen className="w-4 h-4" />
                <span>Read Documentation</span>
              </Link>
            )}

            {product.slug === 'clean-architecture-template' && (
              <>
                <Link
                  href="/architecture"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:border-slate-300 rounded-lg transition-colors whitespace-nowrap"
                >
                  <Layers className="w-4 h-4 text-slate-500" />
                  <span>Architecture Explorer</span>
                </Link>
                <Link
                  href="/products/clean-architecture-scaffolder"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:border-slate-300 rounded-lg transition-colors whitespace-nowrap"
                >
                  <span>ArchStudio Scaffolder</span>
                  <ArrowRight className="w-4 h-4 text-slate-400" />
                </Link>
              </>
            )}

            {product.slug === 'clean-architecture-scaffolder' && (
              <Link
                href="/products/clean-architecture-template"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:border-slate-300 rounded-lg transition-colors whitespace-nowrap"
              >
                <Layers className="w-4 h-4 text-slate-500" />
                <span>Companion Template</span>
              </Link>
            )}

            {product.nugetUrl && (
              <a
                href={product.nugetUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:border-slate-300 rounded-lg transition-colors whitespace-nowrap"
              >
                <span>NuGet Package</span>
                <ArrowUpRight className="w-4 h-4 text-slate-400" />
              </a>
            )}

            {product.githubUrl && (
              <a
                href={product.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:border-slate-300 rounded-lg transition-colors whitespace-nowrap"
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-4 h-4 text-slate-400" />
              </a>
            )}
          </div>

          {product.installCommand && (
            <div className="pt-2">
              <QuickCopyCommand command={product.installCommand} />
            </div>
          )}
        </div>
      </div>

      {/* Live Stats Strip when connected to NuGet/GitHub */}
      {(product.nugetPackageId || product.githubRepo) && (
        <LiveStatsStrip
          slug={product.slug}
          fallbackVersion={product.version}
          ecosystem={product.ecosystem}
          license={product.license}
          nugetUrl={product.nugetUrl}
          githubUrl={product.githubUrl}
        />
      )}

      {/* Key Capabilities */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
          Key Capabilities
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {product.capabilities.map((cap) => (
            <div
              key={cap.index}
              className="p-6 border border-slate-200 rounded-xl bg-white space-y-2.5"
            >
              <p className="text-xs font-mono text-slate-400 tabular-nums">
                {cap.index}.
              </p>
              <h3 className="text-lg font-semibold text-slate-900">
                {cap.title}
              </h3>
              <p className="text-sm font-medium text-slate-700">{cap.summary}</p>
              <p className="text-sm text-slate-600 leading-relaxed">
                {cap.details}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive CLI Builder for the Clean Architecture Template */}
      {product.slug === 'clean-architecture-template' && (
        <section className="space-y-6">
          <div className="space-y-1.5">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              Interactive CLI Generator
            </h2>
            <p className="text-sm text-slate-600">
              Generate tailored <code className="font-mono text-slate-800">dotnet new</code>{' '}
              scaffolding and EF Core migration commands for your solution.
            </p>
          </div>
          <CliGenerator />
        </section>
      )}

      {/* Desktop Setup Guide for ArchStudio Scaffolder */}
      {product.slug === 'clean-architecture-scaffolder' && (
        <section className="p-6 sm:p-8 border border-slate-200 rounded-xl bg-slate-50/70 space-y-6">
          <div className="space-y-1.5">
            <h2 className="text-xl font-bold tracking-tight text-slate-900">
              Run ArchStudio Locally (.NET MAUI Blazor Hybrid)
            </h2>
            <p className="text-sm text-slate-600 max-w-2xl">
              Install the .NET MAUI workload, clone the repository, and launch the desktop
              scaffolder against any solution generated by{' '}
              <Link
                href="/products/clean-architecture-template"
                className="font-medium text-blue-800 hover:underline"
              >
                Minimdev.CleanArchitecture.Template
              </Link>
              .
            </p>
          </div>

          <div className="space-y-3">
            <QuickCopyCommand command="dotnet workload install maui" />
            <QuickCopyCommand command="git clone https://github.com/MinimDev/minimdev-clean-architecture-scaffolder.git" />
            <QuickCopyCommand command="cd minimdev-clean-architecture-scaffolder && dotnet build && dotnet run" />
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2 text-xs font-medium">
            <Link
              href="/docs/clean-architecture-scaffolder/entity-scaffolding-guide"
              className="inline-flex items-center gap-1.5 text-blue-800 hover:text-blue-900"
            >
              <span>Read Entity Scaffolding Guide</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/docs/clean-architecture-scaffolder/customizing-templates"
              className="inline-flex items-center gap-1.5 text-slate-600 hover:text-slate-900"
            >
              <span>Customize Scriban Templates</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </section>
      )}

      {!product.hasDocs && (
        <section className="p-6 border border-slate-200 rounded-xl bg-slate-50/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-sm font-semibold text-slate-900">
              Planned Release Documentation
            </p>
            <p className="text-xs text-slate-600">
              Full Markdown documentation for {product.name} will be published here upon initial preview release.
            </p>
          </div>
          <Link
            href="/changelog"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-800 hover:text-blue-900 whitespace-nowrap"
          >
            <span>Track on Roadmap</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </section>
      )}
    </main>
  );
}
