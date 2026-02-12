import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center h-screen gap-4">
      <p className="text-5xl">🔍</p>
      <h2 className="text-xl font-semibold" style={{ color: 'var(--text)' }}>
        Doc not found
      </h2>
      <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
        This document doesn&apos;t exist in the brain.
      </p>
      <Link
        href="/"
        className="text-sm underline"
        style={{ color: 'var(--accent-light)' }}
      >
        Back home
      </Link>
    </div>
  )
}
