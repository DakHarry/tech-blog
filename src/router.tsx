import { Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import HomePage from './pages/HomePage'
import BlogListPage from './pages/BlogListPage'
import PostPage from './pages/PostPage'
import AboutPage from './pages/AboutPage'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import { Link as RouterLink } from 'react-router-dom'

function NotFoundPage() {
  return (
    <Box sx={{ textAlign: 'center', py: 16 }}>
      <Typography variant="h3" fontWeight={700} mb={2}>
        404
      </Typography>
      <Typography color="text.secondary" mb={4}>
        This page does not exist.
      </Typography>
      <Button component={RouterLink} to="/" variant="contained" color="primary">
        Go Home
      </Button>
    </Box>
  )
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="blog" element={<BlogListPage />} />
        <Route path="blog/:slug" element={<PostPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
