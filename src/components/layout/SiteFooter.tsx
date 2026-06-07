import { Link as RouterLink } from 'react-router-dom'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import IconButton from '@mui/material/IconButton'
import Stack from '@mui/material/Stack'
import Divider from '@mui/material/Divider'
import GitHubIcon from '@mui/icons-material/GitHub'
import LinkedInIcon from '@mui/icons-material/LinkedIn'
import EmailIcon from '@mui/icons-material/Email'
import TerminalIcon from '@mui/icons-material/Terminal'
import { siteConfig } from '@/lib/site-config'

export default function SiteFooter() {
  return (
    <Box
      component="footer"
      sx={{ borderTop: '1px solid', borderColor: 'divider', mt: 'auto' }}
    >
      <Container maxWidth="md">
        <Box
          sx={{
            py: { xs: 6, md: 8 },
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            gap: { xs: 4, md: 0 },
            justifyContent: 'space-between',
          }}
        >
          {/* Left: logo + bio + social */}
          <Box sx={{ maxWidth: 340 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
              <Box
                sx={{
                  width: 28,
                  height: 28,
                  borderRadius: 1,
                  bgcolor: 'rgba(78, 205, 196, 0.15)',
                  border: '1px solid rgba(78, 205, 196, 0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <TerminalIcon sx={{ fontSize: 16, color: 'primary.main' }} />
              </Box>
              <Typography
                fontWeight={700}
                fontSize="0.9rem"
                fontFamily='"JetBrains Mono", monospace'
              >
                {siteConfig.blogName}
              </Typography>
            </Box>
            <Typography variant="body2" color="text.secondary" mb={2}>
              {siteConfig.author.bio}
            </Typography>
            <Stack direction="row" spacing={0.5}>
              <IconButton
                href={siteConfig.author.github}
                target="_blank"
                rel="noopener noreferrer"
                size="small"
                aria-label="GitHub"
                sx={{ color: 'text.secondary', '&:hover': { color: 'text.primary' } }}
              >
                <GitHubIcon fontSize="small" />
              </IconButton>
              <IconButton
                href={siteConfig.author.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                size="small"
                aria-label="LinkedIn"
                sx={{ color: 'text.secondary', '&:hover': { color: 'text.primary' } }}
              >
                <LinkedInIcon fontSize="small" />
              </IconButton>
              <IconButton
                href={siteConfig.author.email}
                size="small"
                aria-label="Email"
                sx={{ color: 'text.secondary', '&:hover': { color: 'text.primary' } }}
              >
                <EmailIcon fontSize="small" />
              </IconButton>
            </Stack>
          </Box>

          {/* Right: quick links */}
          <Box>
            <Typography
              variant="caption"
              color="text.secondary"
              fontWeight={600}
              letterSpacing="0.08em"
              textTransform="uppercase"
              display="block"
              mb={1.5}
            >
              Quick Links
            </Typography>
            <Stack spacing={1}>
              {siteConfig.nav.map((item) => (
                <Typography
                  key={item.href}
                  component={RouterLink}
                  to={item.href}
                  variant="body2"
                  color="text.secondary"
                  sx={{
                    textDecoration: 'none',
                    '&:hover': { color: 'text.primary' },
                    transition: 'color 0.15s',
                  }}
                >
                  {item.label}
                </Typography>
              ))}
            </Stack>
          </Box>
        </Box>

        <Divider />
        <Typography
          variant="caption"
          color="text.secondary"
          display="block"
          textAlign="center"
          py={2}
        >
          © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
        </Typography>
      </Container>
    </Box>
  )
}
