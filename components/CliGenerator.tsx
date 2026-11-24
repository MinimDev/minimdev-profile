'use client';

import { useMemo, useState } from 'react';
import { Check, Copy, FolderTree, RotateCcw, Terminal } from 'lucide-react';

type CommandMode = 'full' | 'create' | 'install';

function sanitizeProjectName(raw: string): string {
  const cleaned = raw
    .trim()
    .replace(/[^a-zA-Z0-9._-]/g, '')
    .replace(/^[0-9._-]+/, '');
  return cleaned || 'MyCompany.OrderService';
}

export default function CliGenerator() {
  const [projectNameInput, setProjectNameInput] = useState('MyCompany.OrderService');
  const [customOutputDir, setCustomOutputDir] = useState('');
  const [mode, setMode] = useState<CommandMode>('full');
  const [includeBuildAndTest, setIncludeBuildAndTest] = useState(true);
  const [includeRunStep, setIncludeRunStep] = useState(true);
  const [copied, setCopied] = useState(false);

  const safeProjectName = useMemo(
    () => sanitizeProjectName(projectNameInput),
    [projectNameInput]
  );

  const outputDir = useMemo(() => {
    const trimmed = customOutputDir.trim().replace(/[^a-zA-Z0-9._/-]/g, '');
    return trimmed || safeProjectName;
  }, [customOutputDir, safeProjectName]);

  const generatedScript = useMemo(() => {
    const lines: string[] = [];

    if (mode === 'install') {
      lines.push('# Install or update Minimdev.CleanArchitecture.Template from NuGet');
      lines.push('dotnet new install Minimdev.CleanArchitecture.Template');
      return lines.join('\n');
    }

    if (mode === 'full') {
      lines.push('# 1. Install the .NET 10 template package from NuGet');
      lines.push('dotnet new install Minimdev.CleanArchitecture.Template');
      lines.push('');
      lines.push('# 2. Scaffold your new enterprise Clean Architecture solution');
    }

    lines.push(`dotnet new cleanarch -n ${safeProjectName} -o ${outputDir}`);

    if (mode === 'full') {
      lines.push(`cd ${outputDir}`);

      if (includeBuildAndTest) {
        lines.push('');
        lines.push('# 3. Build and run all 39 automated unit & SQLite in-memory integration tests');
        lines.push('dotnet build');
        lines.push('dotnet test');
      }

      if (includeRunStep) {
        lines.push('');
        lines.push('# 4. Launch WebAPI (Offline Scalar UI) or full Docker Compose stack');
        lines.push(`dotnet run --project src/Presentation/${safeProjectName}.WebAPI`);
      }
    }

    return lines.join('\n');
  }, [safeProjectName, outputDir, mode, includeBuildAndTest, includeRunStep]);

  const solutionNodes = useMemo(
    () => [
      { path: `${outputDir}/`, role: 'Solution root + Dockerfile & docker-compose.yml' },
      { path: `├── ${safeProjectName}.sln`, role: 'Visual Studio 2022/2026 & Rider solution' },
      { path: '├── src/Core/', role: 'Domain (0 packages) & Application (CQRS, Mediator)' },
      {
        path: '├── src/Infrastructure/',
        role: 'Persistence, Identity (PBAC), Shared, Messaging',
      },
      {
        path: '├── src/Presentation/',
        role: 'WebAPI (Offline Scalar, OTel) & WebUI (MudBlazor)',
      },
      {
        path: '└── tests/',
        role: '39 Unit & SQLite In-Memory Integration Tests',
      },
    ],
    [outputDir, safeProjectName]
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generatedScript);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setProjectNameInput('MyCompany.OrderService');
    setCustomOutputDir('');
    setMode('full');
    setIncludeBuildAndTest(true);
    setIncludeRunStep(true);
  };

  return (
    <div className="border border-slate-200 rounded-xl bg-white overflow-hidden">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-6 py-4 bg-slate-50 border-b border-slate-200">
        <div>
          <h3 className="text-base font-semibold text-slate-900">
            Interactive dotnet new CLI Builder
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Configure your namespace and workflow steps to generate valid .NET 10 scaffolding commands.
          </p>
        </div>
        <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg self-start sm:self-auto">
          {(
            [
              { id: 'full', label: 'Full Setup' },
              { id: 'create', label: 'Create Only' },
              { id: 'install', label: 'Install Only' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setMode(tab.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                mode === tab.id
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
        <div className="lg:col-span-5 p-6 space-y-5">
          <div className="space-y-1.5">
            <label
              htmlFor="cli-project-name"
              className="block text-xs font-medium text-slate-700"
            >
              Solution &amp; Root Namespace (-n)
            </label>
            <input
              id="cli-project-name"
              type="text"
              value={projectNameInput}
              onChange={(e) => setProjectNameInput(e.target.value)}
              disabled={mode === 'install'}
              placeholder="MyCompany.OrderService"
              className="w-full px-3.5 py-2 text-sm font-mono text-slate-900 bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-blue-800 focus:ring-2 focus:ring-blue-800/15 disabled:bg-slate-50 disabled:text-slate-400"
            />
            {projectNameInput !== safeProjectName && mode !== 'install' && (
              <p className="text-xs text-amber-700">
                Normalized to valid C# namespace: <code className="font-mono">{safeProjectName}</code>
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="cli-output-dir"
              className="block text-xs font-medium text-slate-700"
            >
              Output Directory (-o)
            </label>
            <input
              id="cli-output-dir"
              type="text"
              value={customOutputDir}
              onChange={(e) => setCustomOutputDir(e.target.value)}
              disabled={mode === 'install'}
              placeholder={safeProjectName}
              className="w-full px-3.5 py-2 text-sm font-mono text-slate-900 bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-blue-800 focus:ring-2 focus:ring-blue-800/15 disabled:bg-slate-50 disabled:text-slate-400"
            />
          </div>

          {mode === 'full' && (
            <div className="space-y-2.5 pt-1">
              <p className="text-xs font-medium text-slate-700">
                Include Post-Scaffold Commands
              </p>
              <label className="flex items-start gap-2.5 text-sm text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeBuildAndTest}
                  onChange={(e) => setIncludeBuildAndTest(e.target.checked)}
                  className="mt-1 rounded border-slate-300 text-blue-800 focus:ring-blue-800"
                />
                <span>
                  Build &amp; run 39 automated tests
                  <span className="block text-xs text-slate-500">
                    SQLite in-memory integration tests require zero SQL Server setup
                  </span>
                </span>
              </label>

              <label className="flex items-start gap-2.5 text-sm text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeRunStep}
                  onChange={(e) => setIncludeRunStep(e.target.checked)}
                  className="mt-1 rounded border-slate-300 text-blue-800 focus:ring-blue-800"
                />
                <span>
                  Launch WebAPI &amp; Offline Scalar UI
                  <span className="block text-xs text-slate-500">
                    Starts src/Presentation/{safeProjectName}.WebAPI
                  </span>
                </span>
              </label>
            </div>
          )}

          <div className="pt-2 flex items-center justify-between border-t border-slate-100">
            <span className="text-xs text-slate-500">
              Short name: <code className="font-mono text-slate-700">cleanarch</code>
            </span>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 transition-colors whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col divide-y divide-slate-200 bg-slate-50/40">
          <div className="p-6 space-y-3">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-700">
                <Terminal className="w-3.5 h-3.5 text-slate-500" />
                <span>Generated Shell Script</span>
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-blue-800 hover:bg-blue-900 rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Copied Script</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Script</span>
                  </>
                )}
              </button>
            </div>

            <pre className="p-4 bg-slate-900 text-slate-100 rounded-lg text-xs sm:text-[13px] leading-relaxed font-mono overflow-x-auto">
              <code>{generatedScript}</code>
            </pre>
          </div>

          <div className="p-6 space-y-3">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-700">
              <FolderTree className="w-3.5 h-3.5 text-slate-500" />
              <span>Resulting Clean Architecture Solution</span>
            </div>
            <div className="space-y-1.5 font-mono text-xs">
              {solutionNodes.map((node) => (
                <div
                  key={node.path}
                  className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 py-1 border-b border-slate-100 last:border-b-0"
                >
                  <span className="text-slate-900 whitespace-pre">{node.path}</span>
                  <span className="font-sans text-slate-500 text-xs">{node.role}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
