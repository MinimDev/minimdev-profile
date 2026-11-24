import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { PRODUCTS, getProductBySlug } from '@/lib/products';
import {
  getAllDocParams,
  getDocPage,
  getDocsForProduct,
  getGroupedDocs,
} from '@/lib/docs';
import DocsProductSwitcher from '@/components/DocsProductSwitcher';
import MarkdownRenderer from '@/components/MarkdownRenderer';

export function generateStaticParams() {
  return getAllDocParams();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ product: string; slug: string }>;
}): Promise<Metadata> {
  const { product: productSlug, slug } = await params;
  const doc = getDocPage(productSlug, slug);
  const product = getProductBySlug(productSlug);

  if (!doc || !product) {
    return { title: 'Documentation Not Found' };
  }

  return {
    title: `${doc.title} — ${product.shortName}`,
    description: doc.description,
  };
}

export default async function DocArticlePage({
  params,
}: {
  params: Promise<{ product: string; slug: string }>;
}) {
  const { product: productSlug, slug } = await params;
  const product = getProductBySlug(productSlug);
  const doc = getDocPage(productSlug, slug);

  if (!product || !doc) {
    notFound();
  }

  const documentedProducts = PRODUCTS.filter((p) => p.hasDocs);
  const groupedDocs = getGroupedDocs(product.slug);
  const orderedDocs = getDocsForProduct(product.slug);
  const currentIndex = orderedDocs.findIndex((item) => item.slug === doc.slug);
  const prevDoc = currentIndex > 0 ? orderedDocs[currentIndex - 1] : null;
  const nextDoc =
    currentIndex >= 0 && currentIndex < orderedDocs.length - 1
      ? orderedDocs[currentIndex + 1]
      : null;

  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
        {/* Left Sidebar: Product Switcher + Section Navigation */}
        <aside className="lg:col-span-3 pt-8 lg:py-10 lg:border-r lg:border-slate-200 lg:pr-6">
          <div className="lg:sticky lg:top-24 space-y-6">
            <DocsProductSwitcher
              products={documentedProducts}
              currentSlug={product.slug}
            />

            <nav aria-label="Documentation chapters" className="space-y-6">
              {groupedDocs.map((group) => (
                <div key={group.section} className="space-y-2">
                  <p className="text-xs font-semibold text-slate-900">
                    {group.section}
                  </p>
                  <ul className="space-y-1">
                    {group.items.map((item) => {
                      const isActive = item.slug === doc.slug;
                      return (
                        <li key={item.slug}>
                          <Link
                            href={`/docs/${product.slug}/${item.slug}`}
                            className={`block px-3 py-1.5 text-sm rounded-md transition-colors ${
                              isActive
                                ? 'bg-blue-50 text-blue-900 font-medium'
                                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                            }`}
                          >
                            {item.title}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </nav>

            <div className="pt-5 border-t border-slate-200 space-y-2 text-xs text-slate-600">
              <Link
                href={`/products/${product.slug}`}
                className="block hover:text-slate-900 transition-colors"
              >
                Product Overview
              </Link>
              {product.nugetUrl && (
                <a
                  href={product.nugetUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-slate-900 transition-colors"
                >
                  <span>NuGet Package</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
                </a>
              )}
              {product.githubUrl && (
                <div>
                  <a
                    href={product.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:text-slate-900 transition-colors"
                  >
                    <span>GitHub Source</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </aside>

        {/* Center: Main Markdown Article */}
        <main className="lg:col-span-6 xl:col-span-7 py-8 lg:py-10 min-w-0">
          <div className="space-y-4 pb-8 border-b border-slate-200">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <Link href="/products" className="hover:text-slate-900">
                Docs
              </Link>
              <span aria-hidden="true">/</span>
              <Link
                href={`/products/${product.slug}`}
                className="hover:text-slate-900"
              >
                {product.shortName}
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-slate-700">{doc.section}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              {doc.title}
            </h1>

            {doc.description && (
              <p className="text-base text-slate-600 leading-relaxed">
                {doc.description}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 pt-1">
              <span>{product.ecosystem}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">
                Updated {doc.updatedAt}
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{doc.readingTimeMinutes} min read</span>
            </div>
          </div>

          <article className="py-8">
            <MarkdownRenderer content={doc.content} />
          </article>

          {/* Prev / Next Navigation */}
          <nav
            aria-label="Documentation pagination"
            className="pt-8 mt-6 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            <div>
              {prevDoc && (
                <Link
                  href={`/docs/${product.slug}/${prevDoc.slug}`}
                  className="block p-4 border border-slate-200 rounded-lg hover:border-slate-300 transition-colors"
                >
                  <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Previous</span>
                  </span>
                  <p className="text-sm font-semibold text-slate-900 mt-1">
                    {prevDoc.title}
                  </p>
                </Link>
              )}
            </div>

            <div>
              {nextDoc && (
                <Link
                  href={`/docs/${product.slug}/${nextDoc.slug}`}
                  className="block p-4 border border-slate-200 rounded-lg hover:border-slate-300 transition-colors sm:text-right"
                >
                  <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                    <span>Next</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                  <p className="text-sm font-semibold text-slate-900 mt-1">
                    {nextDoc.title}
                  </p>
                </Link>
              )}
            </div>
          </nav>
        </main>

        {/* Right Sidebar: On This Page Table of Contents */}
        <aside className="hidden lg:block lg:col-span-3 xl:col-span-2 py-10">
          <div className="sticky top-24 space-y-3">
            <p className="text-xs font-semibold text-slate-900">On this page</p>
            {doc.headings.length === 0 ? (
              <p className="text-xs text-slate-500">Overview</p>
            ) : (
              <ul className="space-y-2 text-xs">
                {doc.headings.map((heading) => (
                  <li
                    key={heading.id}
                    className={heading.level === 3 ? 'pl-3' : ''}
                  >
                    <a
                      href={`#${heading.id}`}
                      className="text-slate-600 hover:text-blue-800 transition-colors leading-snug block"
                    >
                      {heading.text}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
