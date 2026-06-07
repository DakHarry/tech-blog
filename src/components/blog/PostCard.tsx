import { Link as RouterLink } from 'react-router-dom'
import Card from '@mui/material/Card'
import CardActionArea from '@mui/material/CardActionArea'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Stack from '@mui/material/Stack'
import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward'
import TagChip from './TagChip'
import type { PostMeta } from '@/lib/types'
import { formatDateEn } from '@/lib/format'

interface PostCardProps {
  post: PostMeta
}

export default function PostCard({ post }: PostCardProps) {
  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        overflow: 'hidden',
        '&:hover': {
          borderColor: 'rgba(78, 205, 196, 0.4)',
          '& .post-card-arrow': { opacity: 1 },
          '& .post-card-image': { transform: 'scale(1.05)' },
        },
      }}
    >
      <CardActionArea
        component={RouterLink}
        to={`/blog/${post.slug}`}
        sx={{ display: 'flex', flexDirection: 'column', alignItems: 'stretch', height: '100%' }}
      >
        {/* Cover image */}
        {post.cover && (
          <Box
            sx={{
              aspectRatio: '16/9',
              overflow: 'hidden',
              bgcolor: 'secondary.main',
            }}
          >
            <Box
              component="img"
              src={post.cover}
              alt={post.coverAlt}
              loading="lazy"
              width={640}
              height={360}
              className="post-card-image"
              sx={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transition: 'transform 0.5s ease',
              }}
            />
          </Box>
        )}

        {/* Content */}
        <Box sx={{ p: 2.5, flex: 1, display: 'flex', flexDirection: 'column', gap: 1 }}>
          {/* Date + reading time */}
          <Typography variant="caption" color="text.secondary">
            {formatDateEn(post.date)} · {post.readingMinutes} min read
          </Typography>

          {/* Title */}
          <Typography
            variant="h6"
            fontWeight={600}
            fontSize="1rem"
            lineHeight={1.4}
            sx={{
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              transition: 'color 0.15s',
              '&:hover': { color: 'primary.main' },
            }}
          >
            {post.title}
          </Typography>

          {/* Description */}
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}
          >
            {post.description}
          </Typography>

          {/* Tags */}
          {post.tags.length > 0 && (
            <Stack direction="row" spacing={0.75} flexWrap="wrap" useFlexGap mt="auto" pt={0.5}>
              {post.tags.slice(0, 3).map((tag) => (
                <TagChip key={tag} label={tag} />
              ))}
            </Stack>
          )}
        </Box>

        {/* Floating arrow */}
        <ArrowOutwardIcon
          className="post-card-arrow"
          sx={{
            position: 'absolute',
            top: 12,
            right: 12,
            fontSize: 18,
            color: 'primary.main',
            opacity: 0,
            transition: 'opacity 0.2s ease',
          }}
        />
      </CardActionArea>
    </Card>
  )
}
