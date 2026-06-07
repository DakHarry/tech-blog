import { useState, useEffect, type ComponentType } from 'react'
import { useParams, Link as RouterLink } from 'react-router-dom'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import Stack from '@mui/material/Stack'
import Divider from '@mui/material/Divider'
import Paper from '@mui/material/Paper'
import CircularProgress from '@mui/material/CircularProgress'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import AccessTimeIcon from '@mui/icons-material/AccessTime'
import MetaTags from '@/components/seo/MetaTags'
import TagChip from '@/components/blog/TagChip'
import RelatedPosts from '@/components/blog/RelatedPosts'
import { mdxComponents } from '@/components/mdx/MdxComponents'
import { getPostBySlug, getRelatedPosts, loadPostContent } from '@/lib/posts'
import { formatDate, formatDateEn } from '@/lib/format'
import { siteConfig } from '@/lib/site-config'

export default function PostPage() {
  const { slug } = useParams<{ slug: string }>()
  const [Content, setContent] = useState<ComponentType<{ components?: Record<string, ComponentType<Record<string, unknown>>> }> | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  const post = slug ? getPostBySlug(slug) : null
  const related = post ? getRelatedPosts(post.slug, post.tags) : []

  useEffect(() => {
    if (!slug) { setError(true); setLoading(false); return }
    setLoading(true)
    setError(false)
    loadPostContent(slug)
      .then((m) => {
        setContent(() => m.default)
        setLoading(false)
      })
      .catch(() => {
        setError(true)
        setLoading(false)
      })
  }, [slug])

  if (!post) {
    return (
      <Container maxWidth="md" sx={{ px: { xs: 2, sm: 3 }, py: 12, textAlign: 'center' }}>
        <Typography variant="h4" fontWeight={700} mb={2}>Post not found</Typography>
        <Button component={RouterLink} to="/blog" startIcon={<ArrowBackIcon />}>Back to blog</Button>
      </Container>
    )
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    image: `${siteConfig.url}${post.cover}`,
    datePublished: post.date,
    author: {
      '@type': 'Person',
      name: post.author,
    },
    publisher: {
      '@type': 'Organization',
      name: siteConfig.blogName,
      url: siteConfig.url,
    },
    url: `${siteConfig.url}/blog/${post.slug}`,
  }

  return (
    <>
      <MetaTags
        title={post.title}
        description={post.description}
        ogImage={post.cover || '/og-default.png'}
        ogType="article"
        canonicalPath={`/blog/${post.slug}`}
        publishedDate={post.date}
        author={post.author}
        jsonLd={jsonLd}
      />

      <Container maxWidth="md" sx={{ px: { xs: 2, sm: 3 } }}>
        <Box sx={{ pt: { xs: 4, sm: 6 }, pb: { xs: 8, sm: 12 } }}>
          {/* Back link */}
          <Button
            component={RouterLink}
            to="/blog"
            startIcon={<ArrowBackIcon />}
            variant="text"
            sx={{ color: 'text.secondary', mb: 4, '&:hover': { color: 'primary.main' } }}
          >
            Back to blog
          </Button>

          {/* Tags */}
          {post.tags.length > 0 && (
            <Stack direction="row" spacing={0.75} flexWrap="wrap" useFlexGap mb={3}>
              {post.tags.map((tag) => (
                <TagChip
                  key={tag}
                  label={tag}
                  linkTo={`/blog?tag=${encodeURIComponent(tag)}`}
                />
              ))}
            </Stack>
          )}

          {/* Title */}
          <Typography
            variant="h3"
            component="h1"
            fontWeight={800}
            letterSpacing="-0.03em"
            lineHeight={1.15}
            mb={2}
            sx={{ fontSize: { xs: '1.8rem', sm: '2.4rem', md: '2.8rem' } }}
          >
            {post.title}
          </Typography>

          {/* Description */}
          <Typography
            variant="h6"
            color="text.secondary"
            fontWeight={400}
            lineHeight={1.6}
            mb={3}
          >
            {post.description}
          </Typography>

          {/* Author / date / reading time */}
          <Stack
            direction="row"
            spacing={2}
            alignItems="center"
            divider={<Box sx={{ width: 4, height: 4, borderRadius: '50%', bgcolor: 'divider' }} />}
            mb={3}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Box
                component="img"
                src={siteConfig.author.avatar}
                alt={post.author}
                width={24}
                height={24}
                sx={{ borderRadius: '50%', objectFit: 'cover' }}
              />
              <Typography variant="body2" color="text.secondary">
                {post.author}
              </Typography>
            </Box>
            <Typography variant="body2" color="text.secondary">
              {formatDateEn(post.date)}
            </Typography>
            <Stack direction="row" spacing={0.5} alignItems="center">
              <AccessTimeIcon sx={{ fontSize: 14, color: 'text.secondary' }} />
              <Typography variant="body2" color="text.secondary">
                {post.readingMinutes} min read
              </Typography>
            </Stack>
          </Stack>

          <Divider sx={{ mb: 4 }} />

          {/* Cover image */}
          {post.cover && (
            <Box
              component="img"
              src={post.cover}
              alt={post.coverAlt}
              loading="eager"
              width={896}
              height={504}
              sx={{
                width: '100%',
                aspectRatio: '16/9',
                objectFit: 'cover',
                borderRadius: 2,
                border: '1px solid',
                borderColor: 'divider',
                display: 'block',
                mb: 5,
              }}
            />
          )}

          {/* MDX content */}
          <Box sx={{ '& > *:first-of-type': { mt: '0 !important' } }}>
            {loading && (
              <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
                <CircularProgress color="primary" size={32} />
              </Box>
            )}
            {error && (
              <Typography color="text.secondary" textAlign="center" py={8}>
                Failed to load post content.
              </Typography>
            )}
            {!loading && !error && Content && (
              <Content components={mdxComponents} />
            )}
          </Box>

          <Divider sx={{ mt: 6, mb: 6 }} />

          {/* Author bio */}
          <Paper
            sx={{
              p: { xs: 2.5, sm: 3.5 },
              display: 'flex',
              gap: { xs: 2, sm: 3 },
              flexDirection: { xs: 'column', sm: 'row' },
              alignItems: { sm: 'flex-start' },
              border: '1px solid',
              borderColor: 'divider',
              borderRadius: 2,
            }}
          >
            <Box
              component="img"
              src={siteConfig.author.avatar}
              alt={siteConfig.author.name}
              width={64}
              height={64}
              sx={{
                width: 64,
                height: 64,
                borderRadius: '50%',
                objectFit: 'cover',
                flexShrink: 0,
                border: '2px solid',
                borderColor: 'divider',
              }}
            />
            <Box>
              <Typography fontWeight={600} mb={0.5}>
                {siteConfig.author.name}
              </Typography>
              <Typography variant="body2" color="text.secondary" mb={1.5}>
                {siteConfig.author.bio}
              </Typography>
              <Button
                component={RouterLink}
                to="/about"
                variant="outlined"
                size="small"
                sx={{ borderColor: 'divider', color: 'text.secondary', '&:hover': { borderColor: 'primary.main', color: 'primary.main' } }}
              >
                More about me
              </Button>
            </Box>
          </Paper>

          {/* Related posts */}
          {related.length > 0 && <RelatedPosts posts={related} />}
        </Box>
      </Container>
    </>
  )
}
