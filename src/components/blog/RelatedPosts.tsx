import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Grid from '@mui/material/Grid'
import PostCard from './PostCard'
import type { PostMeta } from '@/lib/types'

interface RelatedPostsProps {
  posts: PostMeta[]
}

export default function RelatedPosts({ posts }: RelatedPostsProps) {
  if (posts.length === 0) return null

  return (
    <Box mt={8}>
      <Typography variant="h5" fontWeight={700} mb={3}>
        Related Articles
      </Typography>
      <Grid container spacing={3}>
        {posts.map((post) => (
          <Grid item xs={12} sm={6} md={4} key={post.slug}>
            <PostCard post={post} />
          </Grid>
        ))}
      </Grid>
    </Box>
  )
}
