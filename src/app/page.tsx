import { getAllDocsMeta, getAllTags } from '@/lib/brain'
import Shell from '@/components/Shell'

export default function HomePage() {
  const docs = getAllDocsMeta()
  const allTags = getAllTags()
  const recentJournal = docs.filter(d => d.category === 'journal').slice(0, 5)
  const projects = docs.filter(d => d.category === 'projects')
  const concepts = docs.filter(d => d.category === 'concepts')

  return (
    <Shell docs={docs} allTags={allTags}>
      <div className="max-w-4xl mx-auto px-8 py-10">
        {/* Hero */}
        <div className="mb-10">
          <h1
            className="text-3xl font-bold mb-2"
            style={{
              background: 'linear-gradient(135deg, #e6edf3 0%, #a78bfa 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            2nd Brain
          </h1>
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
            {docs.length} documents · {allTags.length} tags
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Recent Journal */}
          {recentJournal.length > 0 && (
            <section>
              <h2
                className="text-xs font-semibold uppercase tracking-widest mb-3"
                style={{ color: 'var(--text-muted)' }}
              >
                Recent Journal
              </h2>
              <div className="space-y-2">
                {recentJournal.map(doc => (
                  <a
                    key={doc.slug}
                    href={`/doc/${doc.slug}`}
                    className="flex items-center justify-between p-3 rounded-lg border transition-colors group"
                    style={{
                      background: 'var(--surface)',
                      borderColor: 'var(--border)',
                    }}
                  >
                    <span
                      className="text-sm font-medium truncate"
                      style={{ color: 'var(--text)' }}
                    >
                      {doc.title}
                    </span>
                    {doc.date && (
                      <span className="text-xs ml-2 shrink-0" style={{ color: 'var(--text-muted)' }}>
                        {doc.date}
                      </span>
                    )}
                  </a>
                ))}
              </div>
            </section>
          )}

          {/* Projects */}
          {projects.length > 0 && (
            <section>
              <h2
                className="text-xs font-semibold uppercase tracking-widest mb-3"
                style={{ color: 'var(--text-muted)' }}
              >
                Projects
              </h2>
              <div className="space-y-2">
                {projects.map(doc => (
                  <a
                    key={doc.slug}
                    href={`/doc/${doc.slug}`}
                    className="block p-3 rounded-lg border transition-colors"
                    style={{
                      background: 'var(--surface)',
                      borderColor: 'var(--border)',
                    }}
                  >
                    <p className="text-sm font-medium" style={{ color: 'var(--text)' }}>
                      {doc.title}
                    </p>
                    {doc.excerpt && (
                      <p className="text-xs mt-1 line-clamp-2" style={{ color: 'var(--text-muted)' }}>
                        {doc.excerpt}
                      </p>
                    )}
                  </a>
                ))}
              </div>
            </section>
          )}

          {/* Concepts */}
          {concepts.length > 0 && (
            <section>
              <h2
                className="text-xs font-semibold uppercase tracking-widest mb-3"
                style={{ color: 'var(--text-muted)' }}
              >
                Concepts
              </h2>
              <div className="space-y-2">
                {concepts.map(doc => (
                  <a
                    key={doc.slug}
                    href={`/doc/${doc.slug}`}
                    className="block p-3 rounded-lg border transition-colors"
                    style={{
                      background: 'var(--surface)',
                      borderColor: 'var(--border)',
                    }}
                  >
                    <p className="text-sm font-medium" style={{ color: 'var(--text)' }}>
                      {doc.title}
                    </p>
                    {doc.tags.length > 0 && (
                      <div className="flex gap-1 mt-1 flex-wrap">
                        {doc.tags.slice(0, 4).map(t => (
                          <span
                            key={t}
                            className="text-xs px-1.5 py-0.5 rounded"
                            style={{ background: '#1c2128', color: 'var(--text-muted)' }}
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                  </a>
                ))}
              </div>
            </section>
          )}
        </div>

        {docs.length === 0 && (
          <div className="text-center py-20">
            <p className="text-lg" style={{ color: 'var(--text-muted)' }}>No brain docs found</p>
            <p className="text-sm mt-2" style={{ color: 'var(--text-muted)' }}>
              Add markdown files to the{' '}
              <code
                className="px-1.5 py-0.5 rounded text-xs"
                style={{ background: 'var(--surface)', color: '#a78bfa' }}
              >
                brain/
              </code>{' '}
              directory
            </p>
          </div>
        )}
      </div>
    </Shell>
  )
}
