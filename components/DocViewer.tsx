import type { Doc } from '@/lib/docs';
import ReactMarkdownContent from './ReactMarkdownContent';

interface DocViewerProps {
  doc: Doc;
}

export default function DocViewer({ doc }: DocViewerProps) {
  return (
    <div className="min-h-screen px-12 py-10 max-w-4xl mx-auto">
      {/* Header */}
      <header className="mb-8">
        <div className="flex items-center gap-2 mb-3">
          <span
            className="text-xs font-medium px-2 py-0.5 rounded-full capitalize"
            style={{
              background: 'rgba(124, 58, 237, 0.15)',
              border: '1px solid rgba(124, 58, 237, 0.3)',
              color: '#a78bfa',
            }}
          >
            {doc.category}
          </span>
          {doc.date && (
            <span className="text-xs" style={{ color: '#484f58' }}>
              {String(doc.date).slice(0, 10)}
            </span>
          )}
        </div>

        <h1 className="text-3xl font-bold mb-3" style={{ color: '#f0f6fc', lineHeight: 1.2 }}>
          {doc.title}
        </h1>

        {doc.tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {doc.tags.map(tag => (
              <span
                key={tag}
                className="text-xs px-2 py-0.5 rounded-full"
                style={{
                  background: '#161b22',
                  border: '1px solid #30363d',
                  color: '#8b949e',
                }}
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
      </header>

      <hr style={{ borderColor: '#21262d', marginBottom: '2rem' }} />

      {/* Markdown content */}
      <article className="prose">
        <ReactMarkdownContent content={doc.content} />
      </article>

      {/* Footer */}
      <footer className="mt-16 pt-6" style={{ borderTop: '1px solid #21262d' }}>
        <p className="text-xs" style={{ color: '#484f58' }}>
          {doc.filePath}
        </p>
      </footer>
    </div>
  );
}
