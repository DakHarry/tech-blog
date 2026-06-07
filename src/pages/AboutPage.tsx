import { Link as RouterLink } from 'react-router-dom'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import Stack from '@mui/material/Stack'
import Divider from '@mui/material/Divider'
import Chip from '@mui/material/Chip'
import GitHubIcon from '@mui/icons-material/GitHub'
import LinkedInIcon from '@mui/icons-material/LinkedIn'
import EmailIcon from '@mui/icons-material/Email'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import MetaTags from '@/components/seo/MetaTags'
import { siteConfig } from '@/lib/site-config'

const skills = [
  'System Design', 'TypeScript', 'React', 'Node.js', 'Python',
  'Cloud Architecture', 'Team Leadership', 'AI/ML', 'DevOps', 'Agile',
]

export default function AboutPage() {
  return (
    <>
      <MetaTags
        title="About"
        description={`Learn more about ${siteConfig.author.name} — ${siteConfig.author.bio}`}
        canonicalPath="/about"
      />

      <Container maxWidth="md" sx={{ px: { xs: 2, sm: 3 } }}>
        <Box sx={{ py: { xs: 6, sm: 10 } }}>
          {/* Profile header */}
          <Box
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', sm: 'row' },
              gap: { xs: 3, sm: 5 },
              alignItems: { sm: 'center' },
              mb: { xs: 5, sm: 7 },
            }}
          >
            <Box
              component="img"
              src={siteConfig.author.avatar}
              alt={siteConfig.author.name}
              width={120}
              height={120}
              sx={{
                width: { xs: 80, sm: 120 },
                height: { xs: 80, sm: 120 },
                borderRadius: '50%',
                objectFit: 'cover',
                flexShrink: 0,
                border: '3px solid',
                borderColor: 'primary.main',
              }}
            />
            <Box>
              <Typography
                variant="h3"
                fontWeight={800}
                letterSpacing="-0.03em"
                mb={0.75}
              >
                {siteConfig.author.name}
              </Typography>
              <Typography color="text.secondary" mb={2}>
                Engineering Lead · AI Enthusiast · Writer
              </Typography>
              <Stack direction="row" spacing={1}>
                <Button
                  href={siteConfig.author.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="outlined"
                  size="small"
                  startIcon={<GitHubIcon />}
                  sx={{ borderColor: 'divider', color: 'text.secondary', '&:hover': { borderColor: 'primary.main', color: 'primary.main' } }}
                >
                  GitHub
                </Button>
                <Button
                  href={siteConfig.author.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="outlined"
                  size="small"
                  startIcon={<LinkedInIcon />}
                  sx={{ borderColor: 'divider', color: 'text.secondary', '&:hover': { borderColor: 'primary.main', color: 'primary.main' } }}
                >
                  LinkedIn
                </Button>
                <Button
                  href={siteConfig.author.email}
                  variant="outlined"
                  size="small"
                  startIcon={<EmailIcon />}
                  sx={{ borderColor: 'divider', color: 'text.secondary', '&:hover': { borderColor: 'primary.main', color: 'primary.main' } }}
                >
                  Email
                </Button>
              </Stack>
            </Box>
          </Box>

          <Divider sx={{ mb: 5 }} />

          {/* Bio */}
          <Box mb={6}>
            <Typography variant="h5" fontWeight={700} mb={3}>
              About Me
            </Typography>
            <Typography variant="body1" color="text.secondary" mb={2} lineHeight={1.85}>
              Hi, I'm Harry — an Engineering Lead with a passion for building scalable software and high-performing teams.
              I've spent years navigating the intersection of technology and leadership, learning from both successes and failures along the way.
            </Typography>
            <Typography variant="body1" color="text.secondary" mb={2} lineHeight={1.85}>
              This blog is my space to share practical insights on software architecture, AI applications, team dynamics, and
              the day-to-day realities of engineering leadership. I believe in writing as a tool for thinking clearly —
              and for helping others navigate the same challenges I've faced.
            </Typography>
            <Typography variant="body1" color="text.secondary" lineHeight={1.85}>
              When I'm not coding or writing, I enjoy exploring new technologies, contributing to open source, and
              mentoring engineers who are growing into leadership roles.
            </Typography>
          </Box>

          {/* Skills */}
          <Box mb={6}>
            <Typography variant="h5" fontWeight={700} mb={3}>
              Areas of Focus
            </Typography>
            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
              {skills.map((skill) => (
                <Chip
                  key={skill}
                  label={skill}
                  variant="outlined"
                  size="small"
                  sx={{
                    borderColor: 'divider',
                    color: 'text.secondary',
                    '&:hover': { borderColor: 'primary.main', color: 'primary.main' },
                  }}
                />
              ))}
            </Stack>
          </Box>

          <Divider sx={{ mb: 5 }} />

          {/* CTA */}
          <Box textAlign="center" py={2}>
            <Typography variant="h5" fontWeight={700} mb={1.5}>
              Let's connect
            </Typography>
            <Typography color="text.secondary" mb={3} maxWidth={480} mx="auto">
              Have a question, a project idea, or just want to talk engineering? I'm always happy to chat.
            </Typography>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} justifyContent="center">
              <Button
                href={siteConfig.author.email}
                variant="contained"
                color="primary"
                startIcon={<EmailIcon />}
                sx={{ px: 3 }}
              >
                Send me an email
              </Button>
              <Button
                component={RouterLink}
                to="/blog"
                variant="outlined"
                endIcon={<ArrowForwardIcon />}
                sx={{ px: 3, borderColor: 'divider', color: 'text.secondary', '&:hover': { borderColor: 'primary.main', color: 'primary.main' } }}
              >
                Read the blog
              </Button>
            </Stack>
          </Box>
        </Box>
      </Container>
    </>
  )
}
