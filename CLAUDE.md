# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A Next.js 16 personal tech blog with MDX content, built with the App Router, Tailwind CSS v4, and shadcn/ui. The active app lives in `personal-blog-creation/`; the `360/` directory is a legacy static HTML archive.

## Commands

All commands run from `personal-blog-creation/`:

```bash
pnpm dev       # Start dev server
pnpm build     # Production build
pnpm start     # Start production server
pnpm lint      # ESLint
```

## Architecture

### Content Pipeline

Blog posts are MDX files in `content/posts/`. The `lib/posts.ts` module reads them at build time using `gray-matter` (frontmatter) and `next-mdx-remote` (rendering). Required frontmatter fields: `title`, `description`, `author`, `date`, `tags` (array), `cover`, `coverAlt`.

### Routing

Uses Next.js App Router (`app/`):
- `/` — home with hero, featured post, recent 3 posts, topic tags
- `/blog` — full listing with tag filtering (`blog-explorer.tsx` handles client-side filter state)
- `/blog/[slug]` — dynamic post page; slug = MDX filename without extension
- `/about` — static about page

### Key Modules

- `lib/posts.ts` — post loading, metadata parsing, related post logic (by tag overlap)
- `lib/site-config.ts` — site metadata, navigation config, author info; edit here to change nav or author details
- `components/mdx-components.tsx` — custom renderers for MDX elements; extend here when adding new MDX component support
- `components/blog-explorer.tsx` — client component handling tag filter UI and post list

### Styling

Tailwind CSS v4 via PostCSS. shadcn/ui components in `components/ui/` use the Base Nova style with CSS variables. Dark mode is the default color scheme.

### Path Aliases

`@/*` resolves to the project root (`personal-blog-creation/`), so imports look like `@/lib/posts` or `@/components/site-header`.

## Deployment

Vercel (Vercel Analytics is integrated). `next.config.mjs` disables image optimization (`unoptimized: true`) and suppresses TypeScript build errors — avoid relying on the build to catch type issues; run `tsc --noEmit` locally.
