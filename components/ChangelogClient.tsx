'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import {
  CHANGELOG_RELEASES,
  ROADMAP_MILESTONES,
  type ChangeType,
} from '@/lib/products';

type TypeFilter = 'All' | ChangeType;

const CHANGE_TYPES: TypeFilter[] = ['All', 'Added', 'Improved', 'Fixed'];

export default function ChangelogClient() {
  const [productFilter, setProductFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<TypeFilter>('All');

  const productOptions = useMemo(() => {
    const map = new Map<string, string>();
    for (const rel of CHANGELOG_RELEASES) {
      map.set(rel.productSlug, rel.productName);
    }
    return Array.from(map.entries());
  }, []);

  const filteredReleases = useMemo(() => {
    return CHANGELOG_RELEASES.filter((release) => {
      if (productFilter !== 'all' && release.productSlug !== productFilter) {
        return false;
      }
      if (typeFilter !== 'All') {
        return release.changes.some((c) => c.type === typeFilter);
      }
      return true;
    }).map((release) => ({
      ...release,
      changes:
        typeFilter === 'All'
          ? release.changes
          : release.changes.filter((c) => c.type === typeFilter),
    }));
  }, [productFilter, typeFilter]);

  const typeLabelColor = (t: ChangeType) => {
    if (t === 'Added') return 'text-emerald-700 font-semibold';
    if (t === 'Improved') return 'text-blue-800 font-semibold';
    return 'text-amber-700 font-semibold';
  };

  return (
    <div className="space-y-16">
      {/* Release Timeline Section */}
      <section className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
              <button
                type="button"
                onClick={() => setProductFilter('all')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  productFilter === 'all'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                All Products
              </button>
              {productOptions.map(([slug, name]) => (
                <button
                  key={slug}
                  type="button"
                  onClick={() => setProductFilter(slug)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    productFilter === slug
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {name}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
              {CHANGE_TYPES.map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setTypeFilter(type)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    typeFilter === type
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <span className="text-xs text-slate-500 tabular-nums whitespace-nowrap">
            {filteredReleases.length} {filteredReleases.length === 1 ? 'release' : 'releases'}
          </span>
        </div>

        {filteredReleases.length === 0 ? (
          <div className="p-10 border border-slate-200 rounded-xl text-center space-y-2">
            <p className="text-sm font-medium text-slate-900">
              No releases match this filter combination
            </p>
            <button
              type="button"
              onClick={() => {
                setProductFilter('all');
                setTypeFilter('All');
              }}
              className="text-xs font-medium text-blue-800 hover:underline"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl bg-white">
            {filteredReleases.map((release) => (
              <article
                key={release.id}
                className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-12 gap-6"
              >
                <div className="md:col-span-4 space-y-1.5">
                  <p className="text-sm font-mono font-semibold text-slate-900 tabular-nums">
                    {release.version}
                  </p>
                  <p className="text-xs text-slate-500 font-mono tabular-nums">
                    {release.date}
                  </p>
                  <p className="text-xs text-slate-600 pt-1">
                    {release.productName}
                  </p>
                </div>

                <div className="md:col-span-8 space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">
                      {release.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed mt-1">
                      {release.summary}
                    </p>
                  </div>

                  <ul className="space-y-2.5 text-sm text-slate-700">
                    {release.changes.map((change, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span
                          className={`text-xs w-16 shrink-0 pt-0.5 ${typeLabelColor(
                            change.type
                          )}`}
                        >
                          {change.type}
                        </span>
                        <span className="leading-relaxed">{change.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Public Multi-Product Roadmap Section */}
      <section className="space-y-6">
        <div className="space-y-2">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
            Public Ecosystem Roadmap
          </h2>
          <p className="text-sm text-slate-600 max-w-2xl">
            Upcoming capabilities across MinimDev templates, standalone .NET libraries, and self-hosted Dokploy container blueprints.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {ROADMAP_MILESTONES.map((milestone) => (
            <div
              key={milestone.id}
              className="p-6 border border-slate-200 rounded-xl bg-white flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span className="font-mono font-semibold text-slate-900 tabular-nums">
                    {milestone.quarter}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span
                    className={
                      milestone.status === 'Active'
                        ? 'text-emerald-700 font-medium'
                        : milestone.status === 'In Progress'
                          ? 'text-amber-700 font-medium'
                          : 'text-blue-800 font-medium'
                    }
                  >
                    {milestone.status}
                  </span>
                </div>

                <div>
                  <p className="text-xs text-slate-500">{milestone.productName}</p>
                  <h3 className="text-base font-semibold text-slate-900 mt-1">
                    {milestone.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mt-2">
                    {milestone.description}
                  </p>
                </div>

                <ul className="space-y-1.5 text-xs text-slate-600 pt-2 border-t border-slate-100">
                  {milestone.deliverables.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>

              {milestone.productSlug && (
                <Link
                  href={`/products/${milestone.productSlug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-800 hover:text-blue-900"
                >
                  <span>View product details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
