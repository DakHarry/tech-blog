import { useState, useMemo, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import Box from '@mui/material/Box'
import TextField from '@mui/material/TextField'
import InputAdornment from '@mui/material/InputAdornment'
import IconButton from '@mui/material/IconButton'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import Grid from '@mui/material/Grid'
import SearchIcon from '@mui/icons-material/Search'
import CloseIcon from '@mui/icons-material/Close'
import Fuse from 'fuse.js'
import PostCard from './PostCard'
import TagChip from './TagChip'
import type { PostMeta } from '@/lib/types'

interface BlogExplorerProps {
  posts: PostMeta[]
  allTags: string[]
}

export default function BlogExplorer({ posts, allTags }: BlogExplorerProps) {
  const [searchParams, setSearchParams] = useSearchParams()
  const [query, setQuery] = useState('')
  const [activeTag, setActiveTag] = useState<string | null>(
    searchParams.get('tag'),
  )

  useEffect(() => {
    setActiveTag(searchParams.get('tag'))
  }, [searchParams])

  const fuse = useMemo(
    () =>
      new Fuse(posts, {
        keys: ['title', 'description', 'tags'],
        threshold: 0.4,
        ignoreLocation: true,
      }),
    [posts],
  )

  const filtered = useMemo(() => {
    let result = posts

    if (activeTag) {
      result = result.filter((p) => p.tags.includes(activeTag))
    }

    if (query.trim()) {
      const searchTarget = activeTag
        ? new Fuse(result, { keys: ['title', 'description', 'tags'], threshold: 0.4 })
        : fuse
      result = searchTarget.search(query).map((r) => r.item)
    }

    return result
  }, [posts, activeTag, query, fuse])

  function handleTagClick(tag: string) {
    const next = activeTag === tag ? null : tag
    setActiveTag(next)
    if (next) {
      setSearchParams({ tag: next })
    } else {
      setSearchParams({})
    }
  }

  function clearQuery() {
    setQuery('')
  }

  return (
    <Box>
      {/* Search box */}
      <TextField
        fullWidth
        placeholder="Search articles..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon sx={{ color: 'text.secondary' }} />
            </InputAdornment>
          ),
          endAdornment: query ? (
            <InputAdornment position="end">
              <IconButton size="small" onClick={clearQuery} aria-label="Clear search">
                <CloseIcon fontSize="small" />
              </IconButton>
            </InputAdornment>
          ) : null,
        }}
        sx={{ mb: 3 }}
      />

      {/* Tag filters */}
      <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap mb={4}>
        <TagChip
          label="All"
          active={activeTag === null}
          onClick={() => {
            setActiveTag(null)
            setSearchParams({})
          }}
        />
        {allTags.map((tag) => (
          <TagChip
            key={tag}
            label={tag}
            active={activeTag === tag}
            onClick={() => handleTagClick(tag)}
          />
        ))}
      </Stack>

      {/* Result count */}
      <Typography
        variant="caption"
        color="text.secondary"
        display="block"
        mb={3}
        aria-live="polite"
      >
        {filtered.length} {filtered.length === 1 ? 'article' : 'articles'}
        {activeTag ? ` tagged "${activeTag}"` : ''}
        {query ? ` matching "${query}"` : ''}
      </Typography>

      {/* Post grid */}
      {filtered.length > 0 ? (
        <Grid container spacing={3}>
          {filtered.map((post) => (
            <Grid item xs={12} sm={6} md={4} key={post.slug}>
              <PostCard post={post} />
            </Grid>
          ))}
        </Grid>
      ) : (
        <Box
          sx={{
            border: '1px dashed',
            borderColor: 'divider',
            borderRadius: 2,
            py: 10,
            textAlign: 'center',
          }}
        >
          <Typography color="text.secondary" mb={0.5}>
            No articles found
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Try different keywords or tags
          </Typography>
        </Box>
      )}
    </Box>
  )
}
