import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface MarkdownRendererProps {
  content: string;
  className?: string;
}

export function MarkdownRenderer({ content, className = '' }: MarkdownRendererProps) {
  return (
    <div className={`markdown-body ${className}`}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ children }) => (
            <h1 className="text-2xl md:text-3xl font-bold font-display mt-8 mb-4 leading-tight tracking-tight bg-gradient-to-r from-orange-600 via-red-500 to-pink-500 bg-clip-text text-transparent">
              {children}
            </h1>
          ),
          h2: ({ children }) => (
            <h2 className="text-xl md:text-2xl font-semibold font-display text-foreground mt-6 mb-3 leading-snug flex items-center gap-2">
              <span className="w-1 h-5 bg-gradient-to-b from-orange-500 to-red-500 rounded-full"></span>
              {children}
            </h2>
          ),
          h3: ({ children }) => (
            <h3 className="text-base font-semibold text-orange-700 uppercase tracking-wider mt-5 mb-2 flex items-center gap-2">
              <span className="w-0.5 h-3 bg-orange-500/70 rounded-full"></span>
              {children}
            </h3>
          ),
          p: ({ children }) => (
            <p className="text-foreground/85 leading-relaxed mb-4 text-base md:text-[0.95rem] antialiased">
              {children}
            </p>
          ),
          strong: ({ children }) => (
            <strong className="font-semibold text-foreground bg-gradient-to-r from-orange-500/15 to-pink-400/25 px-1.5 py-0.5 rounded-md">
              {children}
            </strong>
          ),
          em: ({ children }) => (
            <em className="text-red-700 not-italic font-medium">{children}</em>
          ),
          ul: ({ children }) => (
            <ul className="space-y-2 mb-4 pl-4">
              {children}
            </ul>
          ),
          ol: ({ children }) => (
            <ol className="space-y-2 mb-4 pl-4 list-decimal marker:text-orange-600 marker:font-semibold">
              {children}
            </ol>
          ),
          li: ({ children }) => (
            <li className="text-foreground/85 leading-relaxed text-base md:text-[0.95rem] flex gap-3 items-start pl-2">
              <span className="text-orange-600 mt-1 text-sm">▸</span>
              <span>{children}</span>
            </li>
          ),
          blockquote: ({ children }) => (
            <blockquote className="border-l-4 border-orange-400 pl-5 py-3 my-5 bg-gradient-to-r from-orange-500/10 via-pink-400/10 to-transparent rounded-r-lg text-foreground/80 italic">
              {children}
            </blockquote>
          ),
          code: ({ inline, children }: { inline?: boolean; children: React.ReactNode }) =>
            inline ? (
              <code className="bg-secondary border border-border text-red-700 px-2 py-1 rounded-md text-sm font-mono">
                {children}
              </code>
            ) : (
              <pre className="bg-secondary border border-border rounded-xl p-5 my-5 overflow-x-auto shadow-sm">
                <code className="text-foreground text-sm font-mono leading-relaxed">{children}</code>
              </pre>
            ),
          hr: () => (
            <hr className="border-0 h-px bg-gradient-to-r from-transparent via-orange-400/50 to-pink-300/50 my-8" />
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
