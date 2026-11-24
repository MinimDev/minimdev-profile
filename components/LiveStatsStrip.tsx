'use client';

import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { ProductLiveStats } from '@/lib/stats';

interface LiveStatsStripProps {
  slug: string;
  fallbackVersion: string;
  nugetUrl?: string;
  githubUrl?: string;
}

function formatCompactNumber(value: number): string {
  return new Intl.NumberFormat('en-US').format(value);
}

export default function LiveStatsStrip({
  slug,
  fallbackVersion,
  nugetUrl,
  githubUrl,
}: LiveStatsStripProps) {
  const [stats, setStats] = useState<ProductLiveStats | null>(null);
  const [loadedSlug, setLoadedSlug] = useState<string | null>(null);
  const loading = loadedSlug !== slug;

  useEffect(() => {
    let cancelled = false;

    fetch(`/api/stats/${encodeURIComponent(slug)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data: ProductLiveStats | null) => {
        if (!cancelled) {
          setStats(data);
          setLoadedSlug(slug);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setStats(null);
          setLoadedSlug(slug);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [slug]);

  const versionDisplay = stats?.nugetVersion ?? fallbackVersion;
  const downloadsDisplay =
    typeof stats?.nugetDownloads === 'number'
      ? formatCompactNumber(stats.nugetDownloads)
      : 'NuGet Live';
  const starsDisplay =
    typeof stats?.githubStars === 'number'
      ? formatCompactNumber(stats.githubStars)
      : 'GitHub Repo';
  const forksDisplay =
    typeof stats?.githubForks === 'number'
      ? formatCompactNumber(stats.githubForks)
      : 'MIT Open Source';

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 border border-slate-200 rounded-xl bg-white divide-y lg:divide-y-0 divide-x divide-slate-200 overflow-hidden">
      <div className="p-5">
        <p className="text-xs text-slate-500">NuGet Total Downloads</p>
        {loading ? (
          <div className="h-7 w-24 mt-1.5 bg-slate-100 rounded animate-pulse" />
        ) : (
          <p className="text-xl font-semibold text-slate-900 font-mono tabular-nums mt-1">
            {downloadsDisplay}
          </p>
        )}
        {nugetUrl && (
          <a
            href={nugetUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-xs text-blue-800 hover:underline mt-1.5"
          >
            <span>View on NuGet</span>
            <ArrowUpRight className="w-3 h-3" />
          </a>
        )}
      </div>

      <div className="p-5">
        <p className="text-xs text-slate-500">Latest NuGet Release</p>
        {loading ? (
          <div className="h-7 w-20 mt-1.5 bg-slate-100 rounded animate-pulse" />
        ) : (
          <p className="text-xl font-semibold text-slate-900 font-mono tabular-nums mt-1">
            v{versionDisplay.replace(/^v/i, '')}
          </p>
        )}
        <p className="text-xs text-slate-500 mt-1.5">Target Framework .NET 10</p>
      </div>

      <div className="p-5">
        <p className="text-xs text-slate-500">GitHub Stars</p>
        {loading ? (
          <div className="h-7 w-16 mt-1.5 bg-slate-100 rounded animate-pulse" />
        ) : (
          <p className="text-xl font-semibold text-slate-900 font-mono tabular-nums mt-1">
            {starsDisplay}
          </p>
        )}
        {githubUrl && (
          <a
            href={githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-xs text-blue-800 hover:underline mt-1.5"
          >
            <span>MinimDev Repository</span>
            <ArrowUpRight className="w-3 h-3" />
          </a>
        )}
      </div>

      <div className="p-5">
        <p className="text-xs text-slate-500">Community Forks &amp; License</p>
        {loading ? (
          <div className="h-7 w-20 mt-1.5 bg-slate-100 rounded animate-pulse" />
        ) : (
          <p className="text-xl font-semibold text-slate-900 font-mono tabular-nums mt-1">
            {forksDisplay}
          </p>
        )}
        <p className="text-xs text-slate-500 mt-1.5">
          {stats?.source === 'live'
            ? 'Synced via cached NuGet & GitHub API'
            : 'Permissive MIT License'}
        </p>
      </div>
    </div>
  );
}
