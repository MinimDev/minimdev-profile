'use client';

import { useRouter } from 'next/navigation';
import { ChevronDown } from 'lucide-react';
import type { Product } from '@/lib/products';

interface DocsProductSwitcherProps {
  products: Product[];
  currentSlug: string;
}

export default function DocsProductSwitcher({
  products,
  currentSlug,
}: DocsProductSwitcherProps) {
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selected = products.find((p) => p.slug === e.target.value);
    if (selected && selected.defaultDocSlug) {
      router.push(`/docs/${selected.slug}/${selected.defaultDocSlug}`);
    }
  };

  return (
    <div className="space-y-1.5">
      <label
        htmlFor="docs-product-switcher"
        className="block text-xs font-medium text-slate-500"
      >
        Product Documentation
      </label>
      <div className="relative">
        <select
          id="docs-product-switcher"
          value={currentSlug}
          onChange={handleChange}
          className="w-full appearance-none pl-3 pr-9 py-2 text-xs font-medium text-slate-900 bg-white border border-slate-200 rounded-lg hover:border-slate-300 focus:outline-none focus:border-blue-800 focus:ring-2 focus:ring-blue-800/15 cursor-pointer"
        >
          {products.map((product) => (
            <option key={product.slug} value={product.slug}>
              {product.shortName} ({product.version})
            </option>
          ))}
        </select>
        <ChevronDown className="w-4 h-4 text-slate-400 pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2" />
      </div>
    </div>
  );
}
