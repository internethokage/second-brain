import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="text-center">
        <p className="text-5xl mb-4">📄</p>
        <h2 className="text-xl font-semibold text-[#f0f6fc] mb-2">Doc not found</h2>
        <p className="text-[#8b949e] text-sm mb-6">
          This page doesn't exist in your brain folder.
        </p>
        <Link
          href="/"
          className="text-sm px-4 py-2 rounded-md transition-colors"
          style={{
            background: 'rgba(124, 58, 237, 0.2)',
            border: '1px solid rgba(124, 58, 237, 0.4)',
            color: '#a78bfa',
          }}
        >
          Go home
        </Link>
      </div>
    </div>
  );
}
