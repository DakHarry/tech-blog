import { createTheme } from '@mui/material/styles'

export const theme = createTheme({
  cssVariables: true,
  palette: {
    mode: 'dark',
    primary: { main: '#4ecdc4', contrastText: '#1a1f2e' },
    secondary: { main: '#2a3148', contrastText: '#e8eaf0' },
    background: { default: '#1a1f2e', paper: '#212638' },
    text: { primary: '#e8eaf0', secondary: '#9ba3b8' },
    divider: '#363d57',
    error: { main: '#e05252' },
  },
  typography: {
    fontFamily: '"Inter", system-ui, -apple-system, sans-serif',
    h1: { fontWeight: 700, lineHeight: 1.1 },
    h2: { fontWeight: 700, lineHeight: 1.2 },
    h3: { fontWeight: 600, lineHeight: 1.3 },
    h4: { fontWeight: 600, lineHeight: 1.4 },
    h5: { fontWeight: 600, lineHeight: 1.4 },
    h6: { fontWeight: 600, lineHeight: 1.5 },
    body1: { lineHeight: 1.75 },
    body2: { lineHeight: 1.65 },
  },
  shape: { borderRadius: 10 },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: '#1a1f2e',
          color: '#e8eaf0',
          fontFamily: '"Inter", system-ui, sans-serif',
        },
        '::selection': {
          backgroundColor: 'rgba(78, 205, 196, 0.25)',
          color: '#e8eaf0',
        },
        '::-webkit-scrollbar': { width: '6px' },
        '::-webkit-scrollbar-track': { background: 'transparent' },
        '::-webkit-scrollbar-thumb': {
          background: '#363d57',
          borderRadius: '3px',
        },
        code: {
          fontFamily: '"JetBrains Mono", "Fira Code", monospace',
        },
      },
    },
    MuiAppBar: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: {
          backgroundColor: 'rgba(26, 31, 46, 0.85)',
          backdropFilter: 'blur(12px)',
          borderBottom: '1px solid rgba(54, 61, 87, 0.6)',
        },
      },
    },
    MuiCard: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: {
          backgroundColor: '#212638',
          border: '1px solid #363d57',
          borderRadius: 12,
          transition: 'border-color 0.2s ease',
        },
      },
    },
    MuiPaper: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: '9999px',
          fontWeight: 500,
          fontSize: '0.75rem',
        },
        sizeSmall: {
          height: 'auto',
          padding: '3px 10px',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: 8,
          fontWeight: 500,
        },
      },
    },
    MuiInputBase: {
      styleOverrides: {
        root: {
          borderRadius: '12px !important',
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          '& .MuiOutlinedInput-notchedOutline': {
            borderColor: '#363d57',
          },
          '&:hover .MuiOutlinedInput-notchedOutline': {
            borderColor: '#4ecdc460',
          },
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
            borderColor: '#4ecdc4',
            boxShadow: '0 0 0 3px rgba(78, 205, 196, 0.15)',
          },
        },
      },
    },
    MuiDivider: {
      styleOverrides: {
        root: { borderColor: '#363d57' },
      },
    },
    MuiLink: {
      styleOverrides: {
        root: {
          color: '#4ecdc4',
          '&:hover': { opacity: 0.8 },
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          backgroundColor: '#1a1f2e',
          borderLeft: '1px solid #363d57',
        },
      },
    },
  },
})
