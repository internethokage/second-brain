'use client'

import { useState } from 'react'
import Sidebar from './Sidebar'
import type { BrainDocMeta } from '@/lib/brain'

interface ShellProps {
  docs: BrainDocMeta[]
  allTags: string[]
  children: React.ReactNode
}

export default function Shell({ docs, allTags, children }: ShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true)

  return (
    <div className="flex h-full overflow-hidden">
      {/* Sidebar */}
      <div
        className="flex-shrink-0 transition-all duration-200 overflow-hidden"
        style={{ width: sidebarOpen ? 'var(--sidebar-width)' : '0' }}
      >
        <Sidebar docs={docs} allTags={allTags} />
      </div>

      {/* Main area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Topbar */}
        <div
          className="flex items-center h-10 px-4 border-b flex-shrink-0"
          style={{
            background: '#0d1117',
            borderColor: 'var(--sidebar-border)',
          }}
        >
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-1.5 rounded-md transition-colors"
            style={{ color: 'var(--text-muted)' }}
            title={sidebarOpen ? 'Collapse sidebar' : 'Expand sidebar'}
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  )
}
