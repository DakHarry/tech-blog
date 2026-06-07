/**
 * Prerender script: writes HTML files with correct meta tags for each route.
 * Runs after `vite build`. SEO content (og:image, og:title etc.) is embedded
 * in the static HTML so social scrapers see it without executing JavaScript.
 * Google and modern crawlers also execute JS and will index the full content.
 */

import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync } from 'fs'
import { resolve } from 'path'
import matter from 'gray-matter'

const DIST = resolve('dist')
const POSTS_DIR = resolve('content/posts')

const siteUrl = process.env.SITE_URL ?? 'https://your-blog.vercel.app'
const siteName = 'Distill'
const siteDescription = '分享科技、AI、軟體開發、團隊管理等等個人心得與經驗。'

const template = readFileSync(resolve(DIST, 'index.html'), 'utf-8')

/** Read all posts from MDX frontmatter */
function getPosts() {
  if (!existsSync(POSTS_DIR)) return []
  return readdirSync(POSTS_DIR)
    .filter((f) => f.endsWith('.mdx'))
    .map((file) => {
      const slug = file.replace('.mdx', '')
      const source = readFileSync(resolve(POSTS_DIR, file), 'utf-8')
      const { data } = matter(source)
      return { slug, ...data }
    })
    .sort((a, b) => new Date(b.date) - new Date(a.date))
}

function esc(str) {
  return (str ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

function buildMeta({ title, description, ogImage, ogType = 'website', canonical }) {
  const absOg = ogImage?.startsWith('http') ? ogImage : `${siteUrl}${ogImage ?? '/og-default.png'}`
  return [
    `  <title>${esc(title)}</title>`,
    `  <meta name="description" content="${esc(description)}" />`,
    `  <link rel="canonical" href="${esc(canonical)}" />`,
    `  <meta property="og:title" content="${esc(title)}" />`,
    `  <meta property="og:description" content="${esc(description)}" />`,
    `  <meta property="og:image" content="${esc(absOg)}" />`,
    `  <meta property="og:url" content="${esc(canonical)}" />`,
    `  <meta property="og:type" content="${ogType}" />`,
    `  <meta property="og:site_name" content="${esc(siteName)}" />`,
    `  <meta name="twitter:card" content="summary_large_image" />`,
    `  <meta name="twitter:title" content="${esc(title)}" />`,
    `  <meta name="twitter:description" content="${esc(description)}" />`,
    `  <meta name="twitter:image" content="${esc(absOg)}" />`,
  ].join('\n')
}

function writeRoute(urlPath, meta) {
  // Replace the placeholder <title> from index.html and inject meta before </head>
  const metaBlock = buildMeta({ ...meta, canonical: `${siteUrl}${urlPath}` })
  const html = template
    .replace(/<title>[^<]*<\/title>/, '')
    .replace('</head>', `${metaBlock}\n</head>`)

  const dir = urlPath === '/' ? DIST : resolve(DIST, urlPath.slice(1))
  mkdirSync(dir, { recursive: true })
  writeFileSync(resolve(dir, 'index.html'), html)
  console.log(`  ✓ ${urlPath}`)
}

console.log('Prerendering routes...')

writeRoute('/', {
  title: `${siteName} — 科技 · AI · 工程心法`,
  description: siteDescription,
  ogImage: '/og-default.png',
})

writeRoute('/blog', {
  title: `Blog · ${siteName}`,
  description: 'All articles on software engineering, AI, and team leadership.',
  ogImage: '/og-default.png',
})

writeRoute('/about', {
  title: `About · ${siteName}`,
  description: `Learn more about the author of ${siteName}.`,
  ogImage: '/og-default.png',
})

const posts = getPosts()
for (const post of posts) {
  writeRoute(`/blog/${post.slug}`, {
    title: `${post.title} · ${siteName}`,
    description: post.description,
    ogImage: post.cover ?? '/og-default.png',
    ogType: 'article',
  })
}

console.log(`\nPrerendered ${3 + posts.length} routes.`)
