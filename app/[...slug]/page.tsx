import { notFound } from 'next/navigation';
import { getAllDocs, getDocBySlug, getDocsByCategory } from '@/lib/docs';
import Sidebar from '@/components/Sidebar';
import DocViewer from '@/components/DocViewer';

interface Props {
  params: Promise<{ slug: string[] }>;
}

export async function generateStaticParams() {
  const docs = getAllDocs();
  return docs.map((doc) => ({
    slug: doc.slug.split('/'),
  }));
}

export default async function DocPage({ params }: Props) {
  const { slug } = await params;
  const slugStr = slug.join('/');
  const doc = getDocBySlug(slugStr);

  if (!doc) {
    notFound();
  }

  const docsByCategory = getDocsByCategory();
  const allDocs = getAllDocs();

  return (
    <div className="flex min-h-screen">
      <Sidebar
        docsByCategory={docsByCategory}
        currentSlug={slugStr}
        allDocs={allDocs}
      />
      <main className="flex-1 ml-[280px] min-h-screen">
        <DocViewer doc={doc} />
      </main>
    </div>
  );
}
