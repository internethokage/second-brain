'use client';

import Link from 'next/link';
import { useState, useMemo } from 'react';
import type { Doc } from '@/lib/docs';

interface SidebarProps {
  docsByCategory: Record<string, Doc[]>;
  currentSlug: string;
  allDocs: Doc[];
}

const CATEGORY_ORDER = ['journal', 'projects', 'concepts', 'research'];

const CATEGORY_ICONS: Record<string, string> = {
  journal: '📓',
  concepts: '💡',
  projects: '🛠',
  research: '🔬',
  uncategorized: '📄',
};

const CATEGORY_LABELS: Record<string, string> = {
  journal: 'Journal',
  concepts: 'Concepts',
  projects: 'Projects',
  research: 'Research',
  uncategorized: 'Other',
};

export default function Sidebar({ docsByCategory, currentSlug, allDocs }: SidebarProps) {
  const [query, setQuery] = useState('');
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [collapsedCategories, setCollapsedCategories] = useState<Set<string>>(new Set());

  // All unique tags
  const allTags = useMemo(() => {
    const tags = new Set<string>();
    for (const doc of allDocs) {
      for (const tag of doc.tags) tags.add(tag);
    }
    return Array.from(tags).sort();
  }, [allDocs]);

  // Filter docs based on search + tag
  const filteredDocs = useMemo(() => {
    const q = query.toLowerCase().trim();
    return allDocs.filter(doc => {
      const matchesQuery = !q ||
        doc.title.toLowerCase().includes(q) ||
        doc.content.toLowerCase().includes(q) ||
        doc.tags.some(t => t.toLowerCase().includes(q));
      const matchesTag = !activeTag || doc.tags.includes(activeTag);
      return matchesQuery && matchesTag;
    });
  }, [allDocs, query, activeTag]);

  // Group filtered docs by category
  const filteredByCategory = useMemo(() => {
    const grouped: Record<string, Doc[]> = {};
    for (const doc of filteredDocs) {
      const cat = doc.category;
      if (!grouped[cat]) grouped[cat] = [];
      grouped[cat].push(doc);
    }
    return grouped;
  }, [filteredDocs]);

  const sortedCategories = Object.keys(filteredByCategory).sort((a, b) => {
    const ai = CATEGORY_ORDER.indexOf(a);
    const bi = CATEGORY_ORDER.indexOf(b);
    if (ai === -1 && bi === -1) return a.localeCompare(b);
    if (ai === -1) return 1;
    if (bi === -1) return -1;
    return ai - bi;
  });

  const toggleCategory = (cat: string) => {
    setCollapsedCategories(prev => {
      const next = new Set(prev);
      if (next.has(cat)) next.delete(cat);
      else next.add(cat);
      return next;
    });
  };

  const isSearching = query.trim() !== '' || activeTag !== null;

  return (
    <aside
      className="fixed top-0 left-0 h-screen w-[280px] flex flex-col border-r overflow-hidden"
      style={{ background: '#0d1117', borderColor: '#21262d' }}
    >
      {/* Header */}
      <div className="flex-shrink-0 px-4 pt-5 pb-3">
        <div className="flex items-center gap-2 mb-4">
          <span className="text-lg">🧠</span>
          <h1 className="text-base font-semibold text-[#f0f6fc] tracking-tight">2nd Brain</h1>
        </div>

        {/* Search */}
        <div className="relative">
          <svg
            className="absolute left-2.5 top-2.5 w-3.5 h-3.5 text-[#484f58]"
            fill="none" stroke="currentColor" strokeWidth={2}
            viewBox="0 0 24 24"
          >
            <circle cx={11} cy={11} r={8} />
            <path d="m21 21-4.35-4.35" />
          </svg>
          <input
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search docs..."
            className="w-full pl-8 pr-3 py-1.5 text-sm rounded-md outline-none"
            style={{
              background: '#161b22',
              border: '1px solid #30363d',
              color: '#c9d1d9',
            }}
          />
        </div>
      </div>

      {/* Tags */}
      {allTags.length > 0 && (
        <div className="flex-shrink-0 px-4 pb-3 flex flex-wrap gap-1.5">
          {allTags.slice(0, 10).map(tag => (
            <button
              key={tag}
              onClick={() => setActiveTag(activeTag === tag ? null : tag)}
              className="text-xs px-2 py-0.5 rounded-full transition-colors"
              style={{
                background: activeTag === tag ? '#7c3aed' : '#161b22',
                border: `1px solid ${activeTag === tag ? '#7c3aed' : '#30363d'}`,
                color: activeTag === tag ? '#fff' : '#8b949e',
              }}
            >
              #{tag}
            </button>
          ))}
        </div>
      )}

      {/* Doc list */}
      <div className="flex-1 overflow-y-auto px-2 pb-4">
        {sortedCategories.length === 0 && (
          <p className="text-xs text-[#484f58] px-2 py-4">No results</p>
        )}

        {sortedCategories.map(cat => {
          const docs = filteredByCategory[cat];
          const isCollapsed = !isSearching && collapsedCategories.has(cat);
          return (
            <div key={cat} className="mb-1">
              {/* Category header */}
              <button
                onClick={() => !isSearching && toggleCategory(cat)}
                className="w-full flex items-center gap-1.5 px-2 py-1.5 rounded text-left"
                style={{ color: '#8b949e' }}
              >
                <span className="text-xs">{CATEGORY_ICONS[cat] || '📄'}</span>
                <span className="text-xs font-semibold uppercase tracking-wider flex-1">
                  {CATEGORY_LABELS[cat] || cat}
                </span>
                <span className="text-xs" style={{ color: '#484f58' }}>
                  {docs.length}
                </span>
                {!isSearching && (
                  <svg
                    className="w-3 h-3 transition-transform"
                    style={{ transform: isCollapsed ? 'rotate(-90deg)' : 'none' }}
                    fill="none" stroke="currentColor" strokeWidth={2}
                    viewBox="0 0 24 24"
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                )}
              </button>

              {/* Docs */}
              {!isCollapsed && (
                <ul>
                  {docs.map(doc => {
                    const isActive = doc.slug === currentSlug;
                    return (
                      <li key={doc.slug}>
                        <Link
                          href={`/${doc.slug}`}
                          className="flex items-start gap-2 px-3 py-1.5 rounded-md text-sm leading-snug transition-colors"
                          style={{
                            background: isActive ? 'rgba(124, 58, 237, 0.15)' : 'transparent',
                            color: isActive ? '#a78bfa' : '#c9d1d9',
                          }}
                        >
                          <span className="flex-1 truncate">{doc.title}</span>
                          {doc.date && (
                            <span className="flex-shrink-0 text-xs" style={{ color: '#484f58' }}>
                              {doc.date.toString().slice(0, 10)}
                            </span>
                          )}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <div className="flex-shrink-0 px-4 py-3" style={{ borderTop: '1px solid #21262d' }}>
        <p className="text-xs" style={{ color: '#484f58' }}>
          {allDocs.length} docs · {allTags.length} tags
        </p>
      </div>
    </aside>
  );
}
