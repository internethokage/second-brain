import { notFound } from 'next/navigation'
import { getAllDocsMeta, getAllTags, getDocBySlug } from '@/lib/brain'
import Shell from '@/components/Shell'
import MarkdownRenderer from '@/components/MarkdownRenderer'

interface DocPageProps {
  params: { slug: string[] }
}

export async function generateStaticParams() {
  const docs = getAllDocsMeta()
  return docs.map(doc => ({
    slug: doc.slug.split('/'),
  }))
}

export async function generateMetadata({ params }: DocPageProps) {
  const slug = params.slug.join('/')
  const doc = getDocBySlug(slug)
  if (!doc) return { title: 'Not Found' }
  return {
    title: `${doc.title} — 2nd Brain`,
    description: doc.excerpt,
  }
}

export default async function DocPage({ params }: DocPageProps) {
  const slug = params.slug.join('/')
  const doc = getDocBySlug(slug)

  if (!doc) notFound()

  const docs = getAllDocsMeta()
  const allTags = getAllTags()

  const categoryColors: Record<string, string> = {
    journal: '#059669',
    concepts: '#7c3aed',
    projects: '#2563eb',
    research: '#d97706',
    uncategorized: '#6b7280',
  }

  return (
    <Shell docs={docs} allTags={allTags}>
      <article className="max-w-4xl mx-auto px-8 py-10">
        {/* Doc header */}
        <header className="mb-8 pb-6 border-b" style={{ borderColor: 'var(--border)' }}>
          <div className="flex items-center gap-2 mb-3">
            <span
              className="text-xs font-semibold px-2 py-0.5 rounded-full uppercase tracking-wide"
              style={{
                background: `${categoryColors[doc.category]}22`,
                color: categoryColors[doc.category],
                border: `1px solid ${categoryColors[doc.category]}44`,
              }}
            >
              {doc.category}
            </span>
            {doc.date && (
              <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                {doc.date}
              </span>
            )}
          </div>

          <h1
            className="text-3xl font-bold mb-3"
            style={{ color: 'var(--text)' }}
          >
            {doc.title}
          </h1>

          {doc.tags.length > 0 && (
            <div className="flex gap-1.5 flex-wrap">
              {doc.tags.map(tag => (
                <a
                  key={tag}
                  href={`/?tag=${encodeURIComponent(tag)}`}
                  className="text-xs px-2 py-0.5 rounded-full border transition-colors hover:border-purple-500/50"
                  style={{
                    background: '#1c2128',
                    borderColor: 'var(--border)',
                    color: 'var(--text-muted)',
                  }}
                >
                  #{tag}
                </a>
              ))}
            </div>
          )}
        </header>

        {/* Markdown content */}
        <MarkdownRenderer content={doc.content} />
      </article>
    </Shell>
  )
}
