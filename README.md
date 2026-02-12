# 2nd Brain — Document Viewer

Tre's second brain — a Next.js app that reads Markdown docs from the `brain/` folder and renders them in a clean, dark Obsidian-meets-Linear interface.

## Stack

- **Next.js 14+** App Router + TypeScript
- **Tailwind CSS** — dark theme
- **gray-matter** — YAML frontmatter parsing
- **react-markdown** + **remark-gfm** — markdown rendering
- **rehype-highlight** — syntax highlighting

## Getting Started

```bash
cd brain-app
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Configuration

Set `BRAIN_DOCS_PATH` in `.env.local` to point to your brain folder:

```
BRAIN_DOCS_PATH=/Users/you/.openclaw/workspace/brain
```

Defaults to `../brain` (sibling of brain-app/).

## Folder Structure

```
brain/
  journal/        → Daily entries (sorted by date)
  concepts/       → Deep dives and ideas
  projects/       → Living project docs
  research/       → Research notes
```

## Frontmatter

Docs support YAML frontmatter:

```yaml
---
title: "My Doc Title"
date: 2026-02-12
tags: [tag1, tag2]
category: concepts
---
```

## Features

- 📂 Sidebar grouped by category (journal, projects, concepts, research)
- 🔍 Full-text search across title + content + tags
- 🏷 Tag filtering — click a tag to filter
- 📖 Collapsible category sections
- ✨ Syntax highlighting for code blocks
- 📱 Responsive layout
