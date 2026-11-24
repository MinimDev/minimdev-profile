'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Check, Copy } from 'lucide-react';
import { ARCHITECTURE_LAYERS, type ArchitectureLayer } from '@/lib/products';

interface ArchitectureExplorerProps {
  initialLayerId?: ArchitectureLayer['id'];
}

export default function ArchitectureExplorer({
  initialLayerId = 'domain',
}: ArchitectureExplorerProps) {
  const [selectedId, setSelectedId] = useState<ArchitectureLayer['id']>(initialLayerId);
  const [activeSampleIndex, setActiveSampleIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const selectedLayer =
    ARCHITECTURE_LAYERS.find((layer) => layer.id === selectedId) ??
    ARCHITECTURE_LAYERS[0];

  const activeSample =
    selectedLayer.codeSamples[activeSampleIndex] ?? selectedLayer.codeSamples[0];

  const handleSelectLayer = (id: ArchitectureLayer['id']) => {
    setSelectedId(id);
    setActiveSampleIndex(0);
    setCopied(false);
  };

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(activeSample.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="border border-slate-200 rounded-xl bg-white overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
        {/* Left: Concentric Dependency Selector & Layer List */}
        <div className="lg:col-span-5 p-6 bg-slate-50/60 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div>
              <p className="text-xs font-medium text-slate-500">
                Inward Dependency Flow
              </p>
              <h3 className="text-lg font-semibold text-slate-900 mt-1">
                Inspect Clean Architecture Layers
              </h3>
            </div>

            {/* Concentric Interactive Diagram */}
            <div className="p-4 bg-white border border-slate-200 rounded-xl">
              <div className="space-y-2">
                {[...ARCHITECTURE_LAYERS].reverse().map((layer) => {
                  const isSelected = layer.id === selectedLayer.id;
                  const indentClass =
                    layer.ringOrder === 4
                      ? 'ml-0'
                      : layer.ringOrder === 3
                        ? 'ml-3'
                        : layer.ringOrder === 2
                          ? 'ml-6'
                          : 'ml-9';

                  return (
                    <button
                      key={layer.id}
                      type="button"
                      onClick={() => handleSelectLayer(layer.id)}
                      className={`w-[calc(100%-var(--indent))] ${indentClass} text-left px-3.5 py-2.5 rounded-lg border transition-colors flex items-center justify-between gap-3 ${
                        isSelected
                          ? 'bg-blue-800 text-white border-blue-800'
                          : 'bg-slate-50 text-slate-800 border-slate-200 hover:border-slate-300 hover:bg-slate-100/80'
                      }`}
                      style={
                        {
                          '--indent':
                            layer.ringOrder === 4
                              ? '0px'
                              : layer.ringOrder === 3
                                ? '12px'
                                : layer.ringOrder === 2
                                  ? '24px'
                                  : '36px',
                        } as React.CSSProperties
                      }
                    >
                      <div className="min-w-0">
                        <span
                          className={`text-xs font-mono tabular-nums ${
                            isSelected ? 'text-blue-200' : 'text-slate-400'
                          }`}
                        >
                          0{layer.ringOrder}.{' '}
                        </span>
                        <span className="text-sm font-medium">{layer.name}</span>
                      </div>
                      <ArrowRight
                        className={`w-3.5 h-3.5 shrink-0 ${
                          isSelected ? 'text-white' : 'text-slate-400'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
              <p className="text-xs text-slate-500 mt-3 pt-3 border-t border-slate-100">
                Outer layers depend inward toward Domain. Core Domain holds zero external package references.
              </p>
            </div>
          </div>

          <div className="space-y-2 text-xs text-slate-600 pt-2 border-t border-slate-200">
            <p className="font-semibold text-slate-900">Allowed References</p>
            <p className="font-mono text-slate-700">
              {selectedLayer.allowedDependencies.join(' · ')}
            </p>
          </div>
        </div>

        {/* Right: Active Layer Specification + Real .NET 10 Code Preview */}
        <motion.div
          key={selectedLayer.id}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 p-6 space-y-6"
        >
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 font-mono">
              <span>Ring 0{selectedLayer.ringOrder}</span>
              <span aria-hidden="true">/</span>
              <span className="text-slate-700">{selectedLayer.projectPattern}</span>
            </div>
            <h4 className="text-xl font-semibold text-slate-900">
              {selectedLayer.name}
            </h4>
            <p className="text-sm text-slate-600 leading-relaxed">
              {selectedLayer.summary}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-100">
            <div className="space-y-2">
              <p className="text-xs font-semibold text-slate-900">
                Core Responsibilities
              </p>
              <ul className="space-y-1.5 text-sm text-slate-600">
                {selectedLayer.responsibilities.map((item) => (
                  <li key={item} className="leading-snug">
                    • {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <div className="space-y-1.5">
                <p className="text-xs font-semibold text-slate-900">
                  Dependency Constraint
                </p>
                <p className="text-sm text-slate-600 leading-snug">
                  {selectedLayer.dependencyRule}
                </p>
              </div>
              <div className="space-y-1.5 pt-2 border-t border-slate-100">
                <p className="text-xs font-semibold text-slate-900">
                  Included Stack
                </p>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {selectedLayer.technologies.join(' · ')}
                </p>
              </div>
            </div>
          </div>

          {/* Code Sample Switcher */}
          <div className="space-y-3 pt-4 border-t border-slate-200">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                {selectedLayer.codeSamples.map((sample, idx) => (
                  <button
                    key={sample.id}
                    type="button"
                    onClick={() => {
                      setActiveSampleIndex(idx);
                      setCopied(false);
                    }}
                    className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      activeSampleIndex === idx
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {sample.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={handleCopyCode}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-slate-700 bg-slate-50 border border-slate-200 rounded-md hover:border-slate-300 hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-700" />
                    <span className="text-emerald-700">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-slate-500" />
                    <span>Copy C#</span>
                  </>
                )}
              </button>
            </div>

            <div className="rounded-lg overflow-hidden border border-slate-200">
              <div className="px-4 py-2 bg-slate-100 border-b border-slate-200 text-xs font-mono text-slate-600 truncate">
                {activeSample.fileName}
              </div>
              <pre className="p-4 bg-slate-900 text-slate-100 text-xs leading-relaxed font-mono overflow-x-auto max-h-[340px]">
                <code>{activeSample.code}</code>
              </pre>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
