# 2nd Brain

Tre's personal knowledge base viewer — built by Hex 🔷.

**Obsidian meets Linear**: dark navy sidebar, clean content area, purple/indigo accents.

## Features

- 📁 Document list grouped by category (journal, concepts, projects, research)
- 📖 Markdown rendering with syntax highlighting (Shiki)
- 🔍 Search by title, tags, content excerpt
- 🏷️ Tag filtering
- 📄 YAML frontmatter support (title, date, tags)
- ⚡ Next.js 14 App Router, TypeScript, Tailwind CSS

## Quick Start

```bash
# Install dependencies
npm install

# Run dev server
npm run dev
# → http://localhost:3000
```

## Configuration

Copy `.env.example` to `.env.local` and set `BRAIN_DIR`:

```env
BRAIN_DIR=/path/to/your/brain/folder
```

The default is `../brain` (the `brain/` folder next to this app).

## Brain Doc Format

Docs are markdown files in the brain directory:

```
brain/
  journal/     # Daily entries
  concepts/    # Deep dives
  projects/    # Project docs
  research/    # Research notes
```

Optional frontmatter:

```yaml
---
title: "My Document"
date: 2026-02-12
tags: [tag1, tag2]
category: concepts
---
```

## Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **gray-matter** — frontmatter parsing
- **react-markdown** + **remark-gfm** — markdown rendering
- **shiki** — syntax highlighting
