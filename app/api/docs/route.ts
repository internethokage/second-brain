import { NextResponse } from 'next/server';
import { getAllDocs, getAllTags } from '@/lib/docs';

/**
 * GET /api/docs
 * Returns all docs metadata (no content) + tags.
 * Useful for client-side search/filter UI without loading full content.
 */
export async function GET() {
  const docs = getAllDocs().map(({ slug, title, date, tags, category, excerpt }) => ({
    slug,
    title,
    date,
    tags,
    category,
    excerpt,
  }));
  const tags = getAllTags();

  return NextResponse.json({ docs, tags });
}
