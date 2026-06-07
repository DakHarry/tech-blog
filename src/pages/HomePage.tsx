import { Link as RouterLink } from 'react-router-dom'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import Grid from '@mui/material/Grid'
import Stack from '@mui/material/Stack'
import Chip from '@mui/material/Chip'
import Card from '@mui/material/Card'
import CardActionArea from '@mui/material/CardActionArea'
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import PostCard from '@/components/blog/PostCard'
import TagChip from '@/components/blog/TagChip'
import MetaTags from '@/components/seo/MetaTags'
import { getAllPosts, getAllTags } from '@/lib/posts'
import { formatDateEn } from '@/lib/format'
import { siteConfig } from '@/lib/site-config'

export default function HomePage() {
  const posts = getAllPosts()
  const featured = posts[0]
  const recent = posts.slice(1, 4)
  const allTags = getAllTags()

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteConfig.blogName,
    description: siteConfig.description,
    url: siteConfig.url,
    author: {
      '@type': 'Person',
      name: siteConfig.author.name,
    },
  }

  return (
    <>
      <MetaTags jsonLd={jsonLd} />

      {/* Hero */}
      <Box
        sx={{
          borderBottom: '1px solid',
          borderColor: 'divider',
        }}
      >
        <Container maxWidth="md">
          <Box sx={{ py: { xs: 8, sm: 12 }, px: { xs: 2, sm: 3 } }}>
            <Chip
              icon={<AutoAwesomeIcon sx={{ fontSize: '14px !important' }} />}
              label="科技 · AI · 工程心法"
              size="small"
              variant="outlined"
              sx={{
                mb: 3,
                borderColor: 'rgba(78, 205, 196, 0.4)',
                color: 'primary.main',
                bgcolor: 'rgba(78, 205, 196, 0.06)',
              }}
            />

            <Typography
              variant="h2"
              component="h1"
              sx={{
                fontSize: { xs: '2.2rem', sm: '3rem', md: '3.5rem' },
                fontWeight: 800,
                lineHeight: 1.1,
                letterSpacing: '-0.03em',
                mb: 2.5,
                maxWidth: '14em',
              }}
            >
              Engineering insights,{' '}
              <Box component="span" sx={{ color: 'primary.main' }}>
                distilled
              </Box>
            </Typography>

            <Typography
              variant="h6"
              color="text.secondary"
              fontWeight={400}
              sx={{ maxWidth: '36em', mb: 4, lineHeight: 1.6 }}
            >
              {siteConfig.description}
            </Typography>

            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
              <Button
                component={RouterLink}
                to="/blog"
                variant="contained"
                color="primary"
                size="large"
                endIcon={<ArrowForwardIcon />}
                sx={{ px: 3 }}
              >
                Read the blog
              </Button>
              <Button
                component={RouterLink}
                to="/about"
                variant="outlined"
                size="large"
                sx={{ px: 3, borderColor: 'divider', color: 'text.secondary', '&:hover': { borderColor: 'primary.main', color: 'primary.main' } }}
              >
                About me
              </Button>
            </Stack>
          </Box>
        </Container>
      </Box>

      <Container maxWidth="md" sx={{ px: { xs: 2, sm: 3 } }}>
        {/* Featured post */}
        {featured && (
          <Box
            component="section"
            sx={{ py: { xs: 6, sm: 8 }, borderBottom: '1px solid', borderColor: 'divider' }}
          >
            <Typography
              variant="overline"
              color="text.secondary"
              display="block"
              mb={3}
              letterSpacing="0.1em"
            >
              Featured
            </Typography>

            <Card
              sx={{
                '&:hover': { borderColor: 'rgba(78, 205, 196, 0.4)' },
              }}
            >
              <CardActionArea
                component={RouterLink}
                to={`/blog/${featured.slug}`}
                sx={{
                  display: 'grid',
                  gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
                }}
              >
                {featured.cover && (
                  <Box
                    sx={{
                      aspectRatio: { xs: '16/9', md: '16/10' },
                      overflow: 'hidden',
                      bgcolor: 'secondary.main',
                    }}
                  >
                    <Box
                      component="img"
                      src={featured.cover}
                      alt={featured.coverAlt}
                      loading="eager"
                      width={640}
                      height={400}
                      sx={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        transition: 'transform 0.5s ease',
                        '&:hover': { transform: 'scale(1.03)' },
                      }}
                    />
                  </Box>
                )}

                <Box
                  sx={{
                    p: { xs: 3, sm: 4 },
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    gap: 2,
                  }}
                >
                  <Stack direction="row" spacing={0.75} flexWrap="wrap" useFlexGap>
                    {featured.tags.slice(0, 2).map((tag) => (
                      <TagChip key={tag} label={tag} />
                    ))}
                  </Stack>

                  <Typography variant="h5" fontWeight={700} lineHeight={1.3}>
                    {featured.title}
                  </Typography>

                  <Typography variant="body2" color="text.secondary" lineHeight={1.7}>
                    {featured.description}
                  </Typography>

                  <Typography variant="caption" color="text.secondary">
                    {formatDateEn(featured.date)} · {featured.readingMinutes} min read
                  </Typography>
                </Box>
              </CardActionArea>
            </Card>
          </Box>
        )}

        {/* Recent posts */}
        {recent.length > 0 && (
          <Box
            component="section"
            sx={{ py: { xs: 6, sm: 8 }, borderBottom: '1px solid', borderColor: 'divider' }}
          >
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                mb: 3,
              }}
            >
              <Typography
                variant="overline"
                color="text.secondary"
                letterSpacing="0.1em"
              >
                Recent Posts
              </Typography>
              <Button
                component={RouterLink}
                to="/blog"
                variant="text"
                size="small"
                endIcon={<ArrowForwardIcon fontSize="small" />}
                sx={{ color: 'text.secondary', '&:hover': { color: 'primary.main' } }}
              >
                View all
              </Button>
            </Box>

            <Grid container spacing={3}>
              {recent.map((post) => (
                <Grid item xs={12} sm={6} md={4} key={post.slug}>
                  <PostCard post={post} />
                </Grid>
              ))}
            </Grid>
          </Box>
        )}

        {/* Topics */}
        {allTags.length > 0 && (
          <Box component="section" sx={{ py: { xs: 6, sm: 8 } }}>
            <Typography
              variant="overline"
              color="text.secondary"
              display="block"
              mb={3}
              letterSpacing="0.1em"
            >
              Topics
            </Typography>

            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
              {allTags.map((tag) => (
                <TagChip
                  key={tag}
                  label={tag}
                  linkTo={`/blog?tag=${encodeURIComponent(tag)}`}
                />
              ))}
            </Stack>
          </Box>
        )}
      </Container>
    </>
  )
}
