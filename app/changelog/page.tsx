import type { Metadata } from 'next';
import ChangelogClient from '@/components/ChangelogClient';
import { fetchAllChangelogs } from '@/lib/changelog';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Changelog & Roadmap',
  description:
    'Live release history synced from GitHub and NuGet for Minimdev.CleanArchitecture.Template and MinimDev Clean Architecture Scaffolder.',
};

export default async function ChangelogPage() {
  const releases = await fetchAllChangelogs();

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
          Synced directly with our GitHub repositories and NuGet Gallery—tracking official
          releases of Minimdev.CleanArchitecture.Template and main-branch updates for
          MinimDev Clean Architecture Scaffolder (ArchStudio).
        </p>
      </div>

      <ChangelogClient releases={releases} />
    </main>
  );
}
