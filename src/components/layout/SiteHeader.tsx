import { useState } from 'react'
import { Link as RouterLink, useLocation } from 'react-router-dom'
import AppBar from '@mui/material/AppBar'
import Toolbar from '@mui/material/Toolbar'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import IconButton from '@mui/material/IconButton'
import Drawer from '@mui/material/Drawer'
import List from '@mui/material/List'
import ListItemButton from '@mui/material/ListItemButton'
import ListItemText from '@mui/material/ListItemText'
import Typography from '@mui/material/Typography'
import MenuIcon from '@mui/icons-material/Menu'
import CloseIcon from '@mui/icons-material/Close'
import TerminalIcon from '@mui/icons-material/Terminal'
import Container from '@mui/material/Container'
import { siteConfig } from '@/lib/site-config'

export default function SiteHeader() {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const { pathname } = useLocation()

  return (
    <AppBar position="sticky" component="header">
      <Container maxWidth="md">
        <Toolbar
          disableGutters
          sx={{
            height: 64,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          {/* Logo */}
          <Box
            component={RouterLink}
            to="/"
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              textDecoration: 'none',
              color: 'inherit',
            }}
          >
            <Box
              sx={{
                width: 32,
                height: 32,
                borderRadius: 1.5,
                bgcolor: 'rgba(78, 205, 196, 0.15)',
                border: '1px solid rgba(78, 205, 196, 0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <TerminalIcon sx={{ fontSize: 18, color: 'primary.main' }} />
            </Box>
            <Typography
              fontWeight={700}
              fontSize="1rem"
              fontFamily='"JetBrains Mono", monospace'
              letterSpacing="-0.02em"
            >
              {siteConfig.blogName}
            </Typography>
          </Box>

          {/* Desktop nav */}
          <Box
            component="nav"
            sx={{ display: { xs: 'none', md: 'flex' }, gap: 0.5 }}
          >
            {siteConfig.nav.map((item) => (
              <Button
                key={item.href}
                component={RouterLink}
                to={item.href}
                variant="text"
                size="small"
                sx={{
                  color:
                    pathname === item.href ? 'primary.main' : 'text.secondary',
                  fontWeight: pathname === item.href ? 600 : 400,
                  '&:hover': { color: 'text.primary', bgcolor: 'transparent' },
                }}
              >
                {item.label}
              </Button>
            ))}
          </Box>

          {/* Mobile hamburger */}
          <IconButton
            sx={{ display: { xs: 'flex', md: 'none' }, color: 'text.secondary' }}
            onClick={() => setDrawerOpen(true)}
            aria-label="Open navigation"
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </Container>

      {/* Mobile drawer */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        sx={{ display: { md: 'none' } }}
        PaperProps={{ sx: { width: 240 } }}
      >
        <Box sx={{ p: 2, display: 'flex', justifyContent: 'flex-end' }}>
          <IconButton onClick={() => setDrawerOpen(false)} aria-label="Close navigation">
            <CloseIcon />
          </IconButton>
        </Box>
        <List>
          {siteConfig.nav.map((item) => (
            <ListItemButton
              key={item.href}
              component={RouterLink}
              to={item.href}
              onClick={() => setDrawerOpen(false)}
              selected={pathname === item.href}
            >
              <ListItemText
                primary={item.label}
                primaryTypographyProps={{
                  fontWeight: pathname === item.href ? 600 : 400,
                  color: pathname === item.href ? 'primary.main' : 'text.primary',
                }}
              />
            </ListItemButton>
          ))}
        </List>
      </Drawer>
    </AppBar>
  )
}
