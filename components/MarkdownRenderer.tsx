'use client';

import { useState, type ReactNode } from 'react';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Check, Copy } from 'lucide-react';

interface MarkdownRendererProps {
  content: string;
}

function slugifyText(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

function extractNodeText(children: ReactNode): string {
  if (typeof children === 'string' || typeof children === 'number') {
    return String(children);
  }
  if (Array.isArray(children)) {
    return children.map(extractNodeText).join('');
  }
  if (children && typeof children === 'object' && 'props' in children) {
    const props = (children as { props?: { children?: ReactNode } }).props;
    return extractNodeText(props?.children ?? '');
  }
  return '';
}

function CodeBlock({
  code,
  language,
}: {
  code: string;
  language: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="my-6 rounded-lg border border-slate-200 overflow-hidden not-prose">
      <div className="flex items-center justify-between px-4 py-2 bg-slate-100 border-b border-slate-200">
        <span className="text-xs font-mono text-slate-600">
          {language || 'text'}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 transition-colors"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-700" />
              <span className="text-emerald-700">Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre className="p-4 bg-slate-900 text-slate-100 text-xs sm:text-[13px] leading-relaxed font-mono overflow-x-auto">
        <code>{code}</code>
      </pre>
    </div>
  );
}

export default function MarkdownRenderer({ content }: MarkdownRendererProps) {
  return (
    <div className="prose prose-slate max-w-none prose-headings:font-[family-name:var(--font-display)] prose-headings:tracking-tight prose-headings:text-slate-900 prose-p:text-slate-700 prose-p:leading-7 prose-a:text-blue-800 prose-a:no-underline hover:prose-a:underline prose-strong:text-slate-900 prose-li:text-slate-700 prose-code:text-slate-900 prose-code:bg-slate-100 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:font-normal prose-code:before:content-none prose-code:after:content-none">
      <Markdown
        remarkPlugins={[remarkGfm]}
        components={{
          h2: ({ children }) => {
            const id = slugifyText(extractNodeText(children));
            return (
              <h2
                id={id}
                className="scroll-mt-24 text-2xl font-semibold text-slate-900 mt-10 mb-4 pb-2 border-b border-slate-200"
              >
                {children}
              </h2>
            );
          },
          h3: ({ children }) => {
            const id = slugifyText(extractNodeText(children));
            return (
              <h3
                id={id}
                className="scroll-mt-24 text-lg font-semibold text-slate-900 mt-7 mb-3"
              >
                {children}
              </h3>
            );
          },
          pre: ({ children }) => {
            const child = Array.isArray(children) ? children[0] : children;
            if (child && typeof child === 'object' && 'props' in child) {
              const codeProps = (
                child as {
                  props?: { className?: string; children?: ReactNode };
                }
              ).props;
              const match = /language-(\w+)/.exec(codeProps?.className ?? '');
              const rawCode = extractNodeText(codeProps?.children ?? '').replace(
                /\n$/,
                ''
              );
              return (
                <CodeBlock code={rawCode} language={match?.[1] ?? 'shell'} />
              );
            }
            return <pre>{children}</pre>;
          },
          table: ({ children }) => (
            <div className="my-6 overflow-x-auto border border-slate-200 rounded-lg not-prose">
              <table className="w-full text-left border-collapse text-sm">
                {children}
              </table>
            </div>
          ),
          thead: ({ children }) => (
            <thead className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-700">
              {children}
            </thead>
          ),
          th: ({ children }) => <th className="px-4 py-3">{children}</th>,
          td: ({ children }) => (
            <td className="px-4 py-3 text-slate-700 border-t border-slate-100 align-top">
              {children}
            </td>
          ),
        }}
      >
        {content}
      </Markdown>
    </div>
  );
}
