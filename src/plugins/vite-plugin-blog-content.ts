import type { Plugin } from 'vite'
import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import readingTime from 'reading-time'

const VIRTUAL_MANIFEST = 'virtual:blog/manifest'
const RESOLVED_MANIFEST = '\0virtual:blog/manifest'
const VIRTUAL_POST_PREFIX = 'virtual:blog/post/'
const RESOLVED_POST_PREFIX = '\0virtual:blog/post/'

interface PostMeta {
  slug: string
  title: string
  description: string
  author: string
  date: string
  tags: string[]
  cover: string
  coverAlt: string
  readingMinutes: number
}

function getPostsDir(): string {
  return path.resolve(process.cwd(), 'content/posts')
}

function buildManifest(): PostMeta[] {
  const postsDir = getPostsDir()
  if (!fs.existsSync(postsDir)) return []

  const files = fs.readdirSync(postsDir).filter((f) => f.endsWith('.mdx'))

  const posts = files.map((file): PostMeta => {
    const slug = file.replace('.mdx', '')
    const source = fs.readFileSync(path.join(postsDir, file), 'utf-8')
    const { data, content } = matter(source)
    const rt = readingTime(content)

    return {
      slug,
      title: (data['title'] as string) ?? '',
      description: (data['description'] as string) ?? '',
      author: (data['author'] as string) ?? '',
      date: (data['date'] as string) ?? '',
      tags: (data['tags'] as string[]) ?? [],
      cover: (data['cover'] as string) ?? '',
      coverAlt: (data['coverAlt'] as string) ?? '',
      readingMinutes: Math.ceil(rt.minutes),
    }
  })

  return posts.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  )
}

export function blogContentPlugin(): Plugin {
  let manifest: PostMeta[] = []

  return {
    name: 'blog-content',
    buildStart() {
      manifest = buildManifest()
    },
    configureServer() {
      manifest = buildManifest()
    },
    resolveId(id: string) {
      if (id === VIRTUAL_MANIFEST) return RESOLVED_MANIFEST
      if (id.startsWith(VIRTUAL_POST_PREFIX)) {
        return RESOLVED_POST_PREFIX + id.slice(VIRTUAL_POST_PREFIX.length)
      }
    },
    async load(id: string) {
      if (id === RESOLVED_MANIFEST) {
        if (!manifest.length) manifest = buildManifest()

        const importerEntries = manifest
          .map((p) => `  '${p.slug}': () => import('${VIRTUAL_POST_PREFIX}${p.slug}')`)
          .join(',\n')

        return `
export const posts = ${JSON.stringify(manifest, null, 2)};
export const postImporters = {
${importerEntries}
};
`
      }

      if (id.startsWith(RESOLVED_POST_PREFIX)) {
        const slug = id.slice(RESOLVED_POST_PREFIX.length)
        const filePath = path.join(getPostsDir(), `${slug}.mdx`)

        if (!fs.existsSync(filePath)) {
          return `import { jsx as _jsx } from 'react/jsx-runtime';\nexport default function NotFound() { return _jsx('div', { children: 'Not found' }); }`
        }

        const source = fs.readFileSync(filePath, 'utf-8')
        const { content } = matter(source)

        const { compile } = await import('@mdx-js/mdx')
        const remarkGfm = (await import('remark-gfm')).default
        const rehypeSlug = (await import('rehype-slug')).default
        const rehypeHighlight = (await import('rehype-highlight')).default

        const compiled = await compile(content, {
          remarkPlugins: [remarkGfm],
          rehypePlugins: [rehypeSlug, [rehypeHighlight, { detect: true }]],
        })

        return String(compiled)
      }
    },
  }
}

export function getAllSlugs(): string[] {
  const postsDir = path.resolve(process.cwd(), 'content/posts')
  if (!fs.existsSync(postsDir)) return []
  return fs
    .readdirSync(postsDir)
    .filter((f) => f.endsWith('.mdx'))
    .map((f) => f.replace('.mdx', ''))
}
