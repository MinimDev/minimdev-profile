import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export default function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50/70 mt-20">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5 space-y-3">
            <Link
              href="/"
              className="text-base font-bold tracking-tight text-slate-900 font-[family-name:var(--font-display)]"
            >
              MinimDev
            </Link>
            <p className="text-sm text-slate-600 leading-relaxed max-w-sm">
              Minimalist, production-ready .NET 10 Clean Architecture templates, desktop CQRS
              scaffolding tooling, and clear engineering documentation.
            </p>
          </div>

          <div className="md:col-span-2 space-y-2.5">
            <p className="text-xs font-semibold text-slate-900">Platform</p>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>
                <Link href="/products" className="hover:text-slate-900 transition-colors">
                  Products
                </Link>
              </li>
              <li>
                <Link
                  href="/docs/clean-architecture-template/getting-started"
                  className="hover:text-slate-900 transition-colors"
                >
                  Documentation
                </Link>
              </li>
              <li>
                <Link href="/architecture" className="hover:text-slate-900 transition-colors">
                  Architecture
                </Link>
              </li>
              <li>
                <Link href="/changelog" className="hover:text-slate-900 transition-colors">
                  Changelog
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-2.5">
            <p className="text-xs font-semibold text-slate-900">Documentation Guides</p>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>
                <Link
                  href="/docs/clean-architecture-template/getting-started"
                  className="hover:text-slate-900 transition-colors"
                >
                  Getting Started (.NET 10)
                </Link>
              </li>
              <li>
                <Link
                  href="/docs/clean-architecture-template/source-generated-mediator"
                  className="hover:text-slate-900 transition-colors"
                >
                  Source-Generated Mediator
                </Link>
              </li>
              <li>
                <Link
                  href="/docs/clean-architecture-scaffolder/getting-started"
                  className="hover:text-slate-900 transition-colors"
                >
                  ArchStudio Scaffolder
                </Link>
              </li>
              <li>
                <Link
                  href="/docs/clean-architecture-template/dokploy-deployment"
                  className="hover:text-slate-900 transition-colors"
                >
                  Self-Hosting with Dokploy
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-2.5">
            <p className="text-xs font-semibold text-slate-900">Ecosystem</p>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>
                <a
                  href="https://github.com/MinimDev/dotnet-clean-architecture-template"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-slate-900 transition-colors"
                >
                  <span>Template Repo</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/MinimDev/minimdev-clean-architecture-scaffolder"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-slate-900 transition-colors"
                >
                  <span>Scaffolder Repo</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.nuget.org/packages/Minimdev.CleanArchitecture.Template"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-slate-900 transition-colors"
                >
                  <span>NuGet Gallery</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} MinimDev. Released under the MIT License.</p>
          <div className="flex items-center gap-3">
            <span>Git-backed Markdown Docs</span>
            <span aria-hidden="true">·</span>
            <span>Docker &amp; Dokploy Ready</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
