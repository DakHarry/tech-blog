import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import MetaTags from '@/components/seo/MetaTags'
import BlogExplorer from '@/components/blog/BlogExplorer'
import { getAllPosts, getAllTags } from '@/lib/posts'
import { siteConfig } from '@/lib/site-config'

export default function BlogListPage() {
  const posts = getAllPosts()
  const allTags = getAllTags()

  return (
    <>
      <MetaTags
        title="Blog"
        description={`All articles by ${siteConfig.author.name} — ${siteConfig.description}`}
        canonicalPath="/blog"
      />

      <Container maxWidth="md" sx={{ px: { xs: 2, sm: 3 } }}>
        <Box
          sx={{
            pt: { xs: 6, sm: 8 },
            pb: { xs: 4, sm: 6 },
            borderBottom: '1px solid',
            borderColor: 'divider',
            mb: { xs: 4, sm: 6 },
          }}
        >
          <Typography
            variant="h3"
            fontWeight={800}
            letterSpacing="-0.03em"
            mb={1.5}
          >
            Blog
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Thoughts on software engineering, AI, and team leadership.
          </Typography>
        </Box>

        <Box pb={{ xs: 8, sm: 12 }}>
          <BlogExplorer posts={posts} allTags={allTags} />
        </Box>
      </Container>
    </>
  )
}
