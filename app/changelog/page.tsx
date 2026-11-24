import type { Metadata } from 'next';
import ChangelogClient from '@/components/ChangelogClient';

export const metadata: Metadata = {
  title: 'Changelog & Roadmap',
  description:
    'Release notes, version history, and public multi-product roadmap across MinimDev .NET templates and developer tooling.',
};

export default function ChangelogPage() {
  return (
    <main className="max-w-6xl mx-auto px-6 py-14 space-y-10">
      <div className="space-y-3 max-w-3xl">
        <p className="text-xs font-medium text-blue-800">
          Releases &amp; Direction
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
          Changelog &amp; Product Roadmap
        </h1>
        <p className="text-base text-slate-600 leading-relaxed">
          Track versioned changes across MinimDev NuGet packages and inspect upcoming milestones
          for new templates, standalone Roslyn libraries, and Dokploy blueprints.
        </p>
      </div>

      <ChangelogClient />
    </main>
  );
}
