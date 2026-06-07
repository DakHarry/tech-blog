/// <reference types="vite/client" />

import type { PostMeta } from '@/lib/types'
import type { ComponentType } from 'react'

declare module 'virtual:blog/manifest' {
  export const posts: PostMeta[]
  export const postImporters: Record<string, () => Promise<{ default: ComponentType<{ components?: Record<string, ComponentType> }> }>>
}
