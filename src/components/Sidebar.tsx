'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { BrainDocMeta, Category } from '@/lib/brain'

const CATEGORY_LABELS: Record<Category, string> = {
  journal: '📓 Journal',
  concepts: '💡 Concepts',
  projects: '🛠 Projects',
  research: '🔬 Research',
  uncategorized: '📄 Other',
}

const CATEGORY_ORDER: Category[] = ['journal', 'projects', 'concepts', 'research', 'uncategorized']

interface SidebarProps {
  docs: BrainDocMeta[]
  allTags: string[]
}

export default function Sidebar({ docs, allTags }: SidebarProps) {
  const pathname = usePathname()
  const [search, setSearch] = useState('')
  const [activeTag, setActiveTag] = useState<string | null>(null)
  const [collapsed, setCollapsed] = useState<Set<Category>>(new Set())

  const filtered = useMemo(() => {
    let result = docs
    if (activeTag) {
      result = result.filter(d => d.tags.includes(activeTag))
    }
    if (search.trim()) {
      const q = search.toLowerCase()
      result = result.filter(
        d =>
          d.title.toLowerCase().includes(q) ||
          d.tags.some(t => t.toLowerCase().includes(q)) ||
          d.excerpt.toLowerCase().includes(q)
      )
    }
    return result
  }, [docs, search, activeTag])

  const grouped = useMemo(() => {
    const groups: Partial<Record<Category, BrainDocMeta[]>> = {}
    for (const doc of filtered) {
      if (!groups[doc.category]) groups[doc.category] = []
      groups[doc.category]!.push(doc)
    }
    return groups
  }, [filtered])

  const toggleCollapse = (cat: Category) => {
    setCollapsed(prev => {
      const next = new Set(prev)
      if (next.has(cat)) next.delete(cat)
      else next.add(cat)
      return next
    })
  }

  return (
    <aside
      className="flex flex-col h-full overflow-hidden"
      style={{
        width: 'var(--sidebar-width)',
        background: 'var(--sidebar-bg)',
        borderRight: '1px solid var(--sidebar-border)',
      }}
    >
      {/* Header */}
      <div className="px-4 py-5 border-b" style={{ borderColor: 'var(--sidebar-border)' }}>
        <Link href="/" className="block">
          <div className="flex items-center gap-2.5">
            <div
              className="w-7 h-7 rounded-md flex items-center justify-center text-sm font-bold"
              style={{
                background: 'linear-gradient(135deg, #7c3aed, #4f46e5)',
                color: 'white',
              }}
            >
              H
            </div>
            <div>
              <p className="text-sm font-semibold leading-tight" style={{ color: 'var(--text)' }}>
                2nd Brain
              </p>
              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                {docs.length} docs
              </p>
            </div>
          </div>
        </Link>
      </div>

      {/* Search */}
      <div className="px-3 py-3 border-b" style={{ borderColor: 'var(--sidebar-border)' }}>
        <div className="relative">
          <svg
            className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5"
            style={{ color: 'var(--text-muted)' }}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="Search docs…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 text-xs rounded-md outline-none transition-colors"
            style={{
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              color: 'var(--text)',
            }}
          />
          {search && (
            <button
              onClick={() => setSearch('')}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-xs"
              style={{ color: 'var(--text-muted)' }}
            >
              ×
            </button>
          )}
        </div>
      </div>

      {/* Tags */}
      {allTags.length > 0 && (
        <div className="px-3 py-2 border-b overflow-x-auto" style={{ borderColor: 'var(--sidebar-border)' }}>
          <div className="flex gap-1.5 flex-wrap">
            {allTags.slice(0, 12).map(tag => (
              <button
                key={tag}
                onClick={() => setActiveTag(activeTag === tag ? null : tag)}
                className="text-xs px-2 py-0.5 rounded-full border transition-colors whitespace-nowrap"
                style={{
                  background: activeTag === tag ? 'var(--accent)' : 'transparent',
                  borderColor: activeTag === tag ? 'var(--accent)' : 'var(--border)',
                  color: activeTag === tag ? 'white' : 'var(--text-muted)',
                }}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Doc List */}
      <nav className="flex-1 overflow-y-auto py-2">
        {CATEGORY_ORDER.map(cat => {
          const catDocs = grouped[cat]
          if (!catDocs?.length) return null

          const isCollapsed = collapsed.has(cat)

          return (
            <div key={cat} className="mb-1">
              {/* Category header */}
              <button
                onClick={() => toggleCollapse(cat)}
                className="w-full flex items-center justify-between px-4 py-1.5 text-xs font-semibold uppercase tracking-widest transition-colors hover:opacity-80"
                style={{ color: 'var(--text-muted)' }}
              >
                <span>{CATEGORY_LABELS[cat]}</span>
                <svg
                  className={`w-3 h-3 transition-transform ${isCollapsed ? '-rotate-90' : ''}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {!isCollapsed && (
                <ul>
                  {catDocs.map(doc => {
                    const href = `/doc/${doc.slug}`
                    const isActive = pathname === href

                    return (
                      <li key={doc.slug}>
                        <Link
                          href={href}
                          className="flex flex-col px-4 py-2 transition-colors text-sm group"
                          style={{
                            background: isActive ? 'var(--sidebar-active)' : 'transparent',
                            borderLeft: isActive ? '2px solid var(--accent-light)' : '2px solid transparent',
                            color: isActive ? 'var(--text)' : 'var(--text-muted)',
                          }}
                        >
                          <span
                            className="truncate font-medium leading-tight"
                            style={{ color: isActive ? 'var(--text)' : '#c9d1d9' }}
                          >
                            {doc.title}
                          </span>
                          {doc.date && (
                            <span className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
                              {doc.date}
                            </span>
                          )}
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              )}
            </div>
          )
        })}

        {filtered.length === 0 && (
          <div className="px-4 py-8 text-center" style={{ color: 'var(--text-muted)' }}>
            <p className="text-sm">No docs found</p>
            {(search || activeTag) && (
              <button
                onClick={() => { setSearch(''); setActiveTag(null); }}
                className="mt-2 text-xs underline"
                style={{ color: 'var(--accent-light)' }}
              >
                Clear filters
              </button>
            )}
          </div>
        )}
      </nav>
    </aside>
  )
}
