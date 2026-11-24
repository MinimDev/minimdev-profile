'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, BookOpen, Layers, Package, Search, X } from 'lucide-react';
import type { SearchIndexItem } from '@/lib/docs';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type FilterKind = 'All' | 'Product' | 'Docs' | 'Architecture';

const FILTER_TABS: FilterKind[] = ['All', 'Docs', 'Product', 'Architecture'];

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [kindFilter, setKindFilter] = useState<FilterKind>('All');
  const [items, setItems] = useState<SearchIndexItem[]>([]);
  const [hasLoaded, setHasLoaded] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const loading = isOpen && !hasLoaded && !error;

  useEffect(() => {
    if (!isOpen) return;
    const focusTimer = setTimeout(() => inputRef.current?.focus(), 20);
    return () => clearTimeout(focusTimer);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || hasLoaded) return;

    let cancelled = false;

    fetch('/api/search-index')
      .then((res) => {
        if (!res.ok) throw new Error('Unable to load search index');
        return res.json();
      })
      .then((data: { items?: SearchIndexItem[] }) => {
        if (!cancelled) {
          setItems(data.items ?? []);
          setError(null);
          setHasLoaded(true);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setError('Search index is temporarily unavailable.');
          setHasLoaded(true);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [isOpen, hasLoaded]);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (kindFilter !== 'All' && item.kind !== kindFilter) return false;
      if (!q) return true;
      const haystack = `${item.title} ${item.subtitle} ${item.keywords}`.toLowerCase();
      return q.split(/\s+/).every((term) => haystack.includes(term));
    });
  }, [items, kindFilter, query]);

  const clampedActiveIndex =
    filteredItems.length === 0
      ? 0
      : Math.min(activeIndex, filteredItems.length - 1);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filteredItems.length === 0 ? 0 : (prev + 1) % filteredItems.length
        );
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filteredItems.length === 0
            ? 0
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      } else if (e.key === 'Enter' && filteredItems[clampedActiveIndex]) {
        e.preventDefault();
        const target = filteredItems[clampedActiveIndex];
        onClose();
        router.push(target.href);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filteredItems, clampedActiveIndex, onClose, router]);

  const handleSelect = (href: string) => {
    onClose();
    router.push(href);
  };

  const renderIcon = (kind: SearchIndexItem['kind']) => {
    if (kind === 'Product') return <Package className="w-4 h-4 text-slate-500 shrink-0" />;
    if (kind === 'Architecture') return <Layers className="w-4 h-4 text-slate-500 shrink-0" />;
    return <BookOpen className="w-4 h-4 text-slate-500 shrink-0" />;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-16 sm:pt-24"
          role="dialog"
          aria-modal="true"
          aria-label="Search MinimDev documentation and products"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/35 backdrop-blur-[2px]"
          />

          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.99 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-2xl bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-200">
              <Search className="w-4 h-4 text-slate-400 shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                placeholder="Search documentation, CLI commands, architecture layers, or products..."
                className="w-full text-sm text-slate-900 placeholder:text-slate-400 bg-transparent focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setActiveIndex(0);
                  }}
                  className="text-xs text-slate-500 hover:text-slate-900 px-2 py-1 whitespace-nowrap shrink-0"
                >
                  Clear
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="p-1.5 text-slate-500 hover:text-slate-900 rounded-md hover:bg-slate-100 transition-colors shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center justify-between gap-4 px-4 py-2.5 bg-slate-50 border-b border-slate-200">
              <div className="flex items-center gap-1 p-0.5 bg-slate-200/70 rounded-lg">
                {FILTER_TABS.map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => {
                      setKindFilter(tab);
                      setActiveIndex(0);
                    }}
                    className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      kindFilter === tab
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
              <span className="hidden sm:inline text-xs text-slate-500 tabular-nums whitespace-nowrap">
                {filteredItems.length} {filteredItems.length === 1 ? 'result' : 'results'}
              </span>
            </div>

            <div className="max-h-[420px] overflow-y-auto divide-y divide-slate-100">
              {loading && (
                <div className="p-6 space-y-3">
                  <div className="h-11 bg-slate-100 rounded-md animate-pulse" />
                  <div className="h-11 bg-slate-100 rounded-md animate-pulse" />
                  <div className="h-11 bg-slate-100 rounded-md animate-pulse" />
                </div>
              )}

              {!loading && error && (
                <div className="p-8 text-center">
                  <p className="text-sm text-slate-700">{error}</p>
                </div>
              )}

              {!loading && !error && filteredItems.length === 0 && (
                <div className="p-8 text-center space-y-2">
                  <p className="text-sm font-medium text-slate-900">
                    No matching documentation or products
                  </p>
                  <p className="text-xs text-slate-500">
                    Try searching for &ldquo;scaffolder&rdquo;, &ldquo;archstudio&rdquo;, &ldquo;dokploy&rdquo;, &ldquo;jwt&rdquo;, &ldquo;scalar&rdquo;, or &ldquo;clean architecture&rdquo;.
                  </p>
                </div>
              )}

              {!loading &&
                !error &&
                filteredItems.map((item, idx) => {
                  const isActive = idx === clampedActiveIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => handleSelect(item.href)}
                      className={`w-full text-left px-4 py-3.5 flex items-start justify-between gap-4 transition-colors ${
                        isActive ? 'bg-blue-50/70' : 'bg-white hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        <div className="mt-0.5">{renderIcon(item.kind)}</div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 text-xs text-slate-500 mb-0.5">
                            <span>{item.kind}</span>
                            {item.productName && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="truncate">{item.productName}</span>
                              </>
                            )}
                          </div>
                          <p
                            className={`text-sm font-medium truncate ${
                              isActive ? 'text-blue-900' : 'text-slate-900'
                            }`}
                          >
                            {item.title}
                          </p>
                          <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">
                            {item.subtitle}
                          </p>
                        </div>
                      </div>
                      <ArrowRight
                        className={`w-4 h-4 mt-2 shrink-0 transition-transform ${
                          isActive ? 'text-blue-800 translate-x-0.5' : 'text-slate-300'
                        }`}
                      />
                    </button>
                  );
                })}
            </div>

            <div className="flex items-center justify-between px-4 py-2.5 bg-slate-50 border-t border-slate-200 text-xs text-slate-500">
              <div className="flex items-center gap-4">
                <span>↑↓ Navigate</span>
                <span>↵ Open</span>
                <span>Esc Close</span>
              </div>
              <span className="hidden sm:inline">MinimDev Search Index</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
