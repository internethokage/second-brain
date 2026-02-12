import { redirect } from 'next/navigation';
import { getFirstDoc } from '@/lib/docs';

export default function HomePage() {
  const firstDoc = getFirstDoc();
  if (firstDoc) {
    redirect(`/${encodeURIComponent(firstDoc.slug)}`);
  }
  return (
    <main className="flex min-h-screen items-center justify-center">
      <div className="text-center">
        <h1 className="text-2xl font-semibold text-[#f0f6fc] mb-2">2nd Brain</h1>
        <p className="text-[#8b949e]">No docs found in brain/ folder.</p>
      </div>
    </main>
  );
}
