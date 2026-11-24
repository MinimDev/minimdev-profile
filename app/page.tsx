import Link from 'next/link';
import { ArrowRight, ArrowUpRight, BookOpen, Layers, Server } from 'lucide-react';
import { PRODUCTS } from '@/lib/products';
import QuickCopyCommand from '@/components/QuickCopyCommand';
import LiveStatsStrip from '@/components/LiveStatsStrip';
import CliGenerator from '@/components/CliGenerator';

export default function HomePage() {
  const flagship = PRODUCTS[0];

  return (
    <main>
      {/* Hero Section */}
      <section className="border-b border-slate-200 bg-gradient-to-b from-slate-50/70 to-white">
        <div className="max-w-6xl mx-auto px-6 pt-16 pb-16 lg:pt-24 lg:pb-20 space-y-10">
          <div className="max-w-3xl space-y-6">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span className="font-medium text-slate-900">MinimDev Platform</span>
              <span aria-hidden="true">·</span>
              <span>.NET 10 Templates &amp; Scaffolding Tooling</span>
              <span aria-hidden="true">·</span>
              <span>MIT Licensed</span>
            </div>

            <h1 className="text-[clamp(2.25rem,4.2vw,3.65rem)] font-bold tracking-tight text-slate-900 leading-[1.08] [text-wrap:balance]">
              Production .NET architecture without runtime overhead.
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              MinimDev builds open-source .NET 10 templates, visual CQRS scaffolding tools like{' '}
              <Link
                href="/products/clean-architecture-scaffolder"
                className="font-medium text-slate-900 hover:text-blue-800 transition-colors"
              >
                ArchStudio Scaffolder
              </Link>
              , and clear engineering documentation. Start with{' '}
              <span className="font-medium text-slate-900">
                Minimdev.CleanArchitecture.Template
              </span>{' '}
              and ship scalable services faster.
            </p>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-2">
              <Link
                href="/docs/clean-architecture-template/getting-started"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-blue-800 hover:bg-blue-900 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <span>Read Documentation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/architecture"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:border-slate-300 hover:text-slate-900 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <Layers className="w-4 h-4 text-slate-500" />
                <span>Inspect Architecture</span>
              </Link>
            </div>

            <div className="pt-2">
              <QuickCopyCommand
                command={
                  flagship.installCommand ??
                  'dotnet new install Minimdev.CleanArchitecture.Template'
                }
              />
            </div>
          </div>

          {/* Adjacent Proof Strip: Live NuGet & GitHub Metrics */}
          <LiveStatsStrip
            slug={flagship.slug}
            fallbackVersion={flagship.version}
            nugetUrl={flagship.nugetUrl}
            githubUrl={flagship.githubUrl}
          />
        </div>
      </section>

      {/* Flagship Capabilities: Asymmetric Bento Grid */}
      <section className="max-w-6xl mx-auto px-6 py-20 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-medium text-blue-800">
              Flagship Solution Template
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
              Engineered for teams who outgrow boilerplate templates.
            </h2>
          </div>
          <Link
            href={`/products/${flagship.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-800 hover:text-blue-900 whitespace-nowrap shrink-0"
          >
            <span>Full product specification</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {flagship.capabilities.map((cap) => (
            <div
              key={cap.index}
              className={`p-6 border border-slate-200 rounded-xl bg-white flex flex-col justify-between gap-4 ${
                cap.featured ? 'md:col-span-2 bg-slate-50/40' : 'md:col-span-1'
              }`}
            >
              <div className="space-y-2.5">
                <p className="text-xs font-mono text-slate-400 tabular-nums">
                  {cap.index}.
                </p>
                <h3 className="text-lg font-semibold text-slate-900">
                  {cap.title}
                </h3>
                <p className="text-sm font-medium text-slate-700 leading-relaxed">
                  {cap.summary}
                </p>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {cap.details}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive CLI Scaffolding Workbench */}
      <section className="border-y border-slate-200 bg-slate-50/60 py-20">
        <div className="max-w-6xl mx-auto px-6 space-y-8">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-medium text-blue-800">
              Zero-Friction Onboarding
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
              Generate your custom solution command in seconds.
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Customize your solution namespace, output directory, and post-scaffold test and
              WebAPI run steps before pasting into your terminal.
            </p>
          </div>

          <CliGenerator />
        </div>
      </section>

      {/* Multi-Product Ecosystem Section */}
      <section className="max-w-6xl mx-auto px-6 py-20 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-medium text-blue-800">
              Built for Multi-Product Scale
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
              One cohesive home for every MinimDev product and guide.
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Start with our .NET 10 Clean Architecture template and pair it with ArchStudio
              Scaffolder—backed by a unified catalog, Git-backed Markdown documentation engine,
              and public release changelog ready to scale as new products ship.
            </p>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-800 hover:text-blue-900 whitespace-nowrap shrink-0"
          >
            <span>Browse all products</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PRODUCTS.map((product) => (
            <div
              key={product.slug}
              className="p-6 border border-slate-200 rounded-xl bg-white flex flex-col justify-between gap-5"
            >
              <div className="space-y-2.5">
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
                </div>

                <h3 className="text-lg font-semibold text-slate-900">
                  <Link
                    href={`/products/${product.slug}`}
                    className="hover:text-blue-800 transition-colors"
                  >
                    {product.name}
                  </Link>
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {product.tagline}
                </p>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-slate-100 text-xs font-medium">
                <Link
                  href={`/products/${product.slug}`}
                  className="inline-flex items-center gap-1 text-blue-800 hover:text-blue-900"
                >
                  <span>Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>

                {product.hasDocs && product.defaultDocSlug ? (
                  <Link
                    href={`/docs/${product.slug}/${product.defaultDocSlug}`}
                    className="inline-flex items-center gap-1.5 text-slate-600 hover:text-slate-900"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Documentation</span>
                  </Link>
                ) : (
                  <Link
                    href="/changelog"
                    className="text-slate-500 hover:text-slate-900"
                  >
                    View on Roadmap
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Self-Hosted Docker & Dokploy Readiness Banner */}
      <section className="max-w-6xl mx-auto px-6 pb-8">
        <div className="p-8 sm:p-10 border border-slate-200 rounded-xl bg-slate-50/70 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-3">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-600">
              <Server className="w-4 h-4 text-blue-800" />
              <span>Self-Hosted Production Infrastructure</span>
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              Built to run lean on self-hosted Docker &amp; Dokploy.
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed max-w-2xl">
              Multi-stage standalone containers, Traefik zero-downtime healthcheck endpoints
              (<code className="font-mono text-slate-800">/api/health</code>), Git-backed Markdown
              documentation, and stale-while-revalidate edge caching keep memory footprint small
              even under global developer traffic.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
            <Link
              href="/docs/clean-architecture-template/dokploy-deployment"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-blue-800 hover:bg-blue-900 rounded-lg transition-colors whitespace-nowrap"
            >
              <span>Read Dokploy Guide</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="https://github.com/MinimDev/dotnet-clean-architecture-template"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:border-slate-300 rounded-lg transition-colors whitespace-nowrap"
            >
              <span>GitHub Repository</span>
              <ArrowUpRight className="w-4 h-4 text-slate-400" />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
