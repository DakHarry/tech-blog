import { posts, postImporters } from 'virtual:blog/manifest'
import type { PostMeta } from './types'

export type { PostMeta }

export function getAllPosts(): PostMeta[] {
  return posts
}

export function getPostBySlug(slug: string): PostMeta | null {
  return posts.find((p) => p.slug === slug) ?? null
}

export function getAllTags(): string[] {
  const tagSet = new Set<string>()
  for (const post of posts) {
    for (const tag of post.tags) tagSet.add(tag)
  }
  return Array.from(tagSet).sort()
}

export function getRelatedPosts(slug: string, tags: string[], limit = 3): PostMeta[] {
  return posts
    .filter((p) => p.slug !== slug && p.tags.some((t) => tags.includes(t)))
    .sort((a, b) => {
      const aScore = a.tags.filter((t) => tags.includes(t)).length
      const bScore = b.tags.filter((t) => tags.includes(t)).length
      return bScore - aScore
    })
    .slice(0, limit)
}

export function loadPostContent(slug: string) {
  const importer = postImporters[slug]
  if (!importer) return Promise.reject(new Error(`Post not found: ${slug}`))
  return importer()
}
