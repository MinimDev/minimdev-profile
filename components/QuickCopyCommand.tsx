'use client';

import { useState } from 'react';
import { Check, Copy, Terminal } from 'lucide-react';

interface QuickCopyCommandProps {
  command: string;
  label?: string;
}

export default function QuickCopyCommand({
  command,
  label = 'Copy install command',
}: QuickCopyCommandProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="inline-flex items-center justify-between gap-3 w-full sm:w-auto max-w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg">
      <div className="flex items-center gap-2.5 min-w-0">
        <Terminal className="w-4 h-4 text-slate-400 shrink-0" />
        <code className="text-xs sm:text-sm text-slate-800 font-mono truncate">
          {command}
        </code>
      </div>
      <button
        type="button"
        onClick={handleCopy}
        aria-label={label}
        className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-md hover:border-slate-300 hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
      >
        {copied ? (
          <>
            <Check className="w-3.5 h-3.5 text-emerald-700" />
            <span className="text-emerald-700">Copied</span>
          </>
        ) : (
          <>
            <Copy className="w-3.5 h-3.5 text-slate-500" />
            <span>Copy</span>
          </>
        )}
      </button>
    </div>
  );
}
