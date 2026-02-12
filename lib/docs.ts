import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const BRAIN_DOCS_PATH = process.env.BRAIN_DOCS_PATH ||
  path.join(process.cwd(), '..', 'brain');

export interface DocFrontmatter {
  title?: string;
  date?: string;
  tags?: string[];
  category?: string;
  [key: string]: unknown;
}

export interface Doc {
  slug: string;
  title: string;
  date: string | null;
  tags: string[];
  category: string;
  content: string;
  excerpt: string;
  filePath: string;
}

const CATEGORIES = ['journal', 'concepts', 'projects', 'research'] as const;
export type Category = typeof CATEGORIES[number];

/**
 * Recursively get all markdown files under a directory,
 * returning paths relative to the base.
 */
function getMarkdownFiles(dir: string, base: string): string[] {
  const files: string[] = [];
  if (!fs.existsSync(dir)) return files;
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...getMarkdownFiles(fullPath, base));
    } else if (entry.isFile() && /\.(md|mdx)$/.test(entry.name)) {
      files.push(path.relative(base, fullPath));
    }
  }
  return files;
}

/**
 * Convert a relative file path to a URL-safe slug.
 * brain/journal/2026-02-12.md → journal/2026-02-12
 */
function pathToSlug(filePath: string): string {
  return filePath.replace(/\.(md|mdx)$/, '').replace(/\\/g, '/');
}

/**
 * Extract category from file path (first directory component).
 */
function categoryFromPath(filePath: string): string {
  const parts = filePath.split('/');
  return parts.length > 1 ? parts[0] : 'uncategorized';
}

/**
 * Get an excerpt from markdown content (first 200 chars, no frontmatter).
 */
function getExcerpt(content: string): string {
  return content
    .replace(/^#+\s+.+$/gm, '') // remove headings
    .replace(/\*\*(.+?)\*\*/g, '$1') // strip bold
    .replace(/\*(.+?)\*/g, '$1') // strip italic
    .replace(/`(.+?)`/g, '$1') // strip code
    .replace(/\[(.+?)\]\(.+?\)/g, '$1') // strip links
    .replace(/\n+/g, ' ')
    .trim()
    .slice(0, 200);
}

/**
 * Load a single doc by slug (e.g. "journal/2026-02-12").
 */
export function getDocBySlug(slug: string): Doc | null {
  const mdPath = path.join(BRAIN_DOCS_PATH, `${slug}.md`);
  const mdxPath = path.join(BRAIN_DOCS_PATH, `${slug}.mdx`);
  const filePath = fs.existsSync(mdPath) ? mdPath : fs.existsSync(mdxPath) ? mdxPath : null;

  if (!filePath) return null;

  const raw = fs.readFileSync(filePath, 'utf-8');
  const { data, content } = matter(raw);
  const fm = data as DocFrontmatter;
  const relative = path.relative(BRAIN_DOCS_PATH, filePath);

  return {
    slug,
    title: fm.title || slug.split('/').pop()?.replace(/-/g, ' ') || slug,
    date: fm.date ? String(fm.date) : null,
    tags: Array.isArray(fm.tags) ? fm.tags.map(String) : [],
    category: fm.category || categoryFromPath(relative),
    content,
    excerpt: getExcerpt(content),
    filePath: relative,
  };
}

/**
 * Load all docs from the brain directory.
 */
export function getAllDocs(): Doc[] {
  const files = getMarkdownFiles(BRAIN_DOCS_PATH, BRAIN_DOCS_PATH);
  return files
    .map(f => getDocBySlug(pathToSlug(f)))
    .filter((d): d is Doc => d !== null)
    .sort((a, b) => {
      // Sort by date desc (journals), then alphabetically
      if (a.date && b.date) return b.date.localeCompare(a.date);
      if (a.date) return -1;
      if (b.date) return 1;
      return a.title.localeCompare(b.title);
    });
}

/**
 * Get docs grouped by category.
 */
export function getDocsByCategory(): Record<string, Doc[]> {
  const docs = getAllDocs();
  const grouped: Record<string, Doc[]> = {};
  for (const doc of docs) {
    const cat = doc.category;
    if (!grouped[cat]) grouped[cat] = [];
    grouped[cat].push(doc);
  }
  return grouped;
}

/**
 * Get all unique tags across all docs.
 */
export function getAllTags(): string[] {
  const docs = getAllDocs();
  const tags = new Set<string>();
  for (const doc of docs) {
    for (const tag of doc.tags) tags.add(tag);
  }
  return Array.from(tags).sort();
}

/**
 * Get the first doc (for redirect from /).
 */
export function getFirstDoc(): Doc | null {
  const docs = getAllDocs();
  return docs[0] ?? null;
}
