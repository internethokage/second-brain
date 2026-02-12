import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

// Brain docs live in the workspace brain/ directory
const BRAIN_DIR = process.env.BRAIN_DIR || path.join(process.cwd(), '..', 'brain')

export type Category = 'journal' | 'concepts' | 'projects' | 'research' | 'uncategorized'

export interface BrainDoc {
  slug: string          // e.g. "journal/2026-02-12"
  filename: string      // e.g. "2026-02-12.md"
  category: Category
  title: string
  date: string | null
  tags: string[]
  content: string       // raw markdown
  excerpt: string       // first 200 chars of content
}

export interface BrainDocMeta extends Omit<BrainDoc, 'content'> {}

const CATEGORIES: Category[] = ['journal', 'concepts', 'projects', 'research']

function parseCategory(dirName: string): Category {
  if (CATEGORIES.includes(dirName as Category)) return dirName as Category
  return 'uncategorized'
}

function parseDate(value: unknown): string | null {
  if (!value) return null
  if (value instanceof Date) return value.toISOString().split('T')[0]
  if (typeof value === 'string') return value
  if (typeof value === 'number') return new Date(value).toISOString().split('T')[0]
  return null
}

function parseTags(value: unknown): string[] {
  if (Array.isArray(value)) return value.map(String)
  if (typeof value === 'string') return value.split(',').map(s => s.trim()).filter(Boolean)
  return []
}

function makeExcerpt(content: string, len = 200): string {
  // Strip frontmatter-adjacent heading and leading whitespace
  const stripped = content
    .replace(/^#{1,6}\s+.+$/m, '')
    .replace(/\s+/g, ' ')
    .trim()
  return stripped.length > len ? stripped.slice(0, len) + '…' : stripped
}

function readDoc(filePath: string, slug: string, category: Category): BrainDoc | null {
  try {
    const raw = fs.readFileSync(filePath, 'utf-8')
    const { data, content } = matter(raw)

    const title: string =
      data.title ||
      content.match(/^#{1,3}\s+(.+)$/m)?.[1] ||
      path.basename(filePath, '.md')

    return {
      slug,
      filename: path.basename(filePath),
      category,
      title: String(title),
      date: parseDate(data.date),
      tags: parseTags(data.tags),
      content,
      excerpt: makeExcerpt(content),
    }
  } catch (err) {
    console.warn(`Failed to read brain doc: ${filePath}`, err)
    return null
  }
}

/**
 * Get all brain documents (with content).
 */
export function getAllDocs(): BrainDoc[] {
  const docs: BrainDoc[] = []

  if (!fs.existsSync(BRAIN_DIR)) {
    console.warn(`Brain directory not found: ${BRAIN_DIR}`)
    return docs
  }

  for (const categoryDir of CATEGORIES) {
    const categoryPath = path.join(BRAIN_DIR, categoryDir)
    if (!fs.existsSync(categoryPath)) continue

    const files = fs.readdirSync(categoryPath).filter(f => f.endsWith('.md'))
    for (const file of files) {
      const slug = `${categoryDir}/${path.basename(file, '.md')}`
      const doc = readDoc(path.join(categoryPath, file), slug, categoryDir)
      if (doc) docs.push(doc)
    }
  }

  // Sort: journal entries newest first, everything else alphabetically
  docs.sort((a, b) => {
    if (a.category === 'journal' && b.category === 'journal') {
      return (b.date || '').localeCompare(a.date || '')
    }
    return a.title.localeCompare(b.title)
  })

  return docs
}

/**
 * Get metadata only (no content) — used for sidebar.
 */
export function getAllDocsMeta(): BrainDocMeta[] {
  return getAllDocs().map(({ content: _content, ...meta }) => meta)
}

/**
 * Get a single doc by slug (e.g. "journal/2026-02-12").
 */
export function getDocBySlug(slug: string): BrainDoc | null {
  const parts = slug.split('/')
  if (parts.length < 2) return null

  const [categoryDir, ...rest] = parts
  const category = parseCategory(categoryDir)
  const filename = rest.join('/') + '.md'
  const filePath = path.join(BRAIN_DIR, categoryDir, filename)

  if (!fs.existsSync(filePath)) return null
  return readDoc(filePath, slug, category)
}

/**
 * Get all unique tags across all docs.
 */
export function getAllTags(): string[] {
  const tagSet = new Set<string>()
  getAllDocsMeta().forEach(doc => doc.tags.forEach(t => tagSet.add(t)))
  return Array.from(tagSet).sort()
}
