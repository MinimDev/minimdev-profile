'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, BookOpen } from 'lucide-react';
import {
  PRODUCTS,
  type ProductCategory,
  type ProductStatus,
} from '@/lib/products';

type CategoryFilter = 'All' | ProductCategory;
type StatusFilter = 'All' | ProductStatus;

const CATEGORIES: CategoryFilter[] = ['All', 'Templates', 'Libraries', 'Tooling'];
const STATUSES: StatusFilter[] = ['All', 'Stable', 'In Progress', 'Planned'];

export default function ProductCatalogClient() {
  const [category, setCategory] = useState<CategoryFilter>('All');
  const [status, setStatus] = useState<StatusFilter>('All');

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      if (category !== 'All' && product.category !== category) return false;
      if (status !== 'All' && product.status !== status) return false;
      return true;
    });
  }, [category, status]);

  const statusTextColor = (s: ProductStatus) => {
    if (s === 'Stable') return 'text-emerald-700 font-medium';
    if (s === 'In Progress') return 'text-amber-700 font-medium';
    return 'text-slate-500 font-medium';
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
            {CATEGORIES.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  category === item
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
            {STATUSES.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setStatus(item)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  status === item
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <p className="text-xs text-slate-500 tabular-nums whitespace-nowrap">
          Showing {filteredProducts.length} of {PRODUCTS.length} products
        </p>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="p-12 border border-slate-200 rounded-xl text-center space-y-3">
          <p className="text-sm font-medium text-slate-900">
            No products match the selected filters
          </p>
          <p className="text-xs text-slate-500">
            Reset filters to view all active and upcoming MinimDev packages.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory('All');
              setStatus('All');
            }}
            className="px-4 py-2 text-xs font-medium text-white bg-blue-800 hover:bg-blue-900 rounded-lg transition-colors"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProducts.map((product) => (
            <article
              key={product.slug}
              className={`p-6 border rounded-xl bg-white flex flex-col justify-between gap-6 transition-colors ${
                product.isFlagship
                  ? 'border-blue-200 md:col-span-2 bg-slate-50/30'
                  : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span className={statusTextColor(product.status)}>
                    {product.status}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{product.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{product.ecosystem}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{product.version}</span>
                  <span aria-hidden="true">·</span>
                  <span>{product.license} License</span>
                </div>

                <div>
                  <Link
                    href={`/products/${product.slug}`}
                    className="text-xl font-semibold text-slate-900 hover:text-blue-800 transition-colors"
                  >
                    {product.name}
                  </Link>
                  <p className="text-sm text-slate-600 leading-relaxed mt-2 max-w-3xl">
                    {product.description}
                  </p>
                </div>

                <p className="text-xs text-slate-500 pt-1">
                  {product.highlights.join(' · ')}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-200/80">
                <div className="flex flex-wrap items-center gap-4">
                  <Link
                    href={`/products/${product.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-800 hover:text-blue-900 whitespace-nowrap"
                  >
                    <span>Explore Product</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>

                  {product.hasDocs && product.defaultDocSlug && (
                    <Link
                      href={`/docs/${product.slug}/${product.defaultDocSlug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 hover:text-slate-900 whitespace-nowrap"
                    >
                      <BookOpen className="w-4 h-4 text-slate-500" />
                      <span>Read Docs</span>
                    </Link>
                  )}
                </div>

                <div className="flex items-center gap-4 text-xs text-slate-600">
                  {product.nugetUrl && (
                    <a
                      href={product.nugetUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 hover:text-slate-900"
                    >
                      <span>NuGet</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
                    </a>
                  )}
                  {product.githubUrl && (
                    <a
                      href={product.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 hover:text-slate-900"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
