
# Distill — Personal Tech Blog

A personal blog for sharing insights on software engineering, AI, and team management.

## Tech Stack

- **Framework**: React 19 + TypeScript
- **UI**: Material UI v6
- **Build**: Vite 6
- **Package Manager**: pnpm
- **Content**: MDX (via custom Vite plugin with virtual modules)
- **Routing**: React Router v7
- **Search**: Fuse.js (fuzzy search)
- **SEO**: react-helmet-async + static prerender script per route
- **Deployment**: GitHub Actions → Vercel (manual trigger)

## Getting Started

```bash
pnpm install
pnpm dev       # http://localhost:5173
pnpm build     # production build + prerender
pnpm preview   # preview production build
```

## Adding a Post

Create a `.mdx` file in `content/posts/` with the following frontmatter:

```yaml
---
title: "Post Title"
description: "Brief description"
author: "Your Name"
date: "YYYY-MM-DD"
tags: ["Tag1", "Tag2"]
cover: "/covers/your-cover.webp"
coverAlt: "Cover image description"
---
```

Cover images go in `public/covers/` (WebP, 1200×675px recommended).
