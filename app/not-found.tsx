import Link from 'next/link';
import { ArrowLeft, BookOpen } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-24 text-center space-y-6">
      <p className="text-xs font-mono text-slate-500 tabular-nums">404</p>
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">
        Page not found
      </h1>
      <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
        The documentation page or product route you requested does not exist or has been moved.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-blue-800 hover:bg-blue-900 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>
        <Link
          href="/docs/clean-architecture-template/getting-started"
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:border-slate-300 rounded-lg transition-colors"
        >
          <BookOpen className="w-4 h-4 text-slate-500" />
          <span>Open Documentation</span>
        </Link>
      </div>
    </main>
  );
}
