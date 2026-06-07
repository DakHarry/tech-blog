import type { ReactNode, ComponentType } from 'react'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'
import Divider from '@mui/material/Divider'
import Link from '@mui/material/Link'

function Heading({ level, children }: { level: 2 | 3 | 4; children: ReactNode }) {
  const variants = { 2: 'h5', 3: 'h6', 4: 'subtitle1' } as const
  const sizes = { 2: { mt: 7, mb: 2 }, 3: { mt: 5, mb: 1.5 }, 4: { mt: 4, mb: 1 } }
  return (
    <Typography
      variant={variants[level]}
      fontWeight={700}
      sx={{ ...sizes[level], scrollMarginTop: '80px' }}
    >
      {children}
    </Typography>
  )
}

function CodeBlock({ children }: { children: ReactNode }) {
  return (
    <Box
      component="pre"
      sx={{
        mt: 3,
        mb: 3,
        p: 2.5,
        bgcolor: '#0d1117',
        border: '1px solid',
        borderColor: 'divider',
        borderRadius: 2,
        overflowX: 'auto',
        '& code': {
          bgcolor: 'transparent',
          p: 0,
          fontSize: '0.875rem',
          fontFamily: '"JetBrains Mono", "Fira Code", monospace',
          lineHeight: 1.7,
        },
      }}
    >
      {children}
    </Box>
  )
}

function InlineCode({ children }: { children: ReactNode }) {
  return (
    <Box
      component="code"
      sx={{
        px: 0.75,
        py: 0.25,
        bgcolor: 'rgba(78, 205, 196, 0.08)',
        color: 'primary.main',
        borderRadius: 0.75,
        fontSize: '0.85em',
        fontFamily: '"JetBrains Mono", "Fira Code", monospace',
        border: '1px solid rgba(78, 205, 196, 0.15)',
      }}
    >
      {children}
    </Box>
  )
}

function MdxImage({
  src,
  alt,
  title,
}: {
  src?: string
  alt?: string
  title?: string
}) {
  return (
    <Box component="figure" sx={{ my: 4, mx: 0 }}>
      <Box
        component="img"
        src={src}
        alt={alt ?? ''}
        loading="lazy"
        sx={{
          width: '100%',
          borderRadius: 2,
          border: '1px solid',
          borderColor: 'divider',
          display: 'block',
        }}
      />
      {(title ?? alt) && (
        <Typography
          component="figcaption"
          variant="caption"
          color="text.secondary"
          display="block"
          textAlign="center"
          mt={1}
        >
          {title ?? alt}
        </Typography>
      )}
    </Box>
  )
}

function MdxVideo({
  src,
  poster,
  title,
}: {
  src?: string
  poster?: string
  title?: string
}) {
  return (
    <Box component="figure" sx={{ my: 4, mx: 0 }}>
      <Box
        component="video"
        src={src}
        poster={poster}
        controls
        preload="none"
        sx={{
          width: '100%',
          borderRadius: 2,
          border: '1px solid',
          borderColor: 'divider',
          display: 'block',
        }}
      />
      {title && (
        <Typography
          component="figcaption"
          variant="caption"
          color="text.secondary"
          display="block"
          textAlign="center"
          mt={1}
        >
          {title}
        </Typography>
      )}
    </Box>
  )
}

export const mdxComponents: Record<string, ComponentType<Record<string, unknown>>> = {
  h2: (({ children }) => <Heading level={2}>{children}</Heading>) as ComponentType<Record<string, unknown>>,
  h3: (({ children }) => <Heading level={3}>{children}</Heading>) as ComponentType<Record<string, unknown>>,
  h4: (({ children }) => <Heading level={4}>{children}</Heading>) as ComponentType<Record<string, unknown>>,
  p: (({ children }) => (
    <Typography
      variant="body1"
      component="p"
      sx={{ mt: 2.5, lineHeight: 1.85, color: 'text.primary' }}
    >
      {children}
    </Typography>
  )) as ComponentType<Record<string, unknown>>,
  a: (({ href, children }) => (
    <Link
      href={href as string}
      target={String(href).startsWith('http') ? '_blank' : undefined}
      rel={String(href).startsWith('http') ? 'noopener noreferrer' : undefined}
      underline="always"
      sx={{ color: 'primary.main' }}
    >
      {children}
    </Link>
  )) as ComponentType<Record<string, unknown>>,
  ul: (({ children }) => (
    <Box
      component="ul"
      sx={{
        mt: 2.5,
        pl: 3,
        '& li': { mb: 0.75, lineHeight: 1.75 },
        '& li::marker': { color: 'primary.main' },
      }}
    >
      {children}
    </Box>
  )) as ComponentType<Record<string, unknown>>,
  ol: (({ children }) => (
    <Box
      component="ol"
      sx={{
        mt: 2.5,
        pl: 3,
        '& li': { mb: 0.75, lineHeight: 1.75 },
        '& li::marker': { color: 'primary.main' },
      }}
    >
      {children}
    </Box>
  )) as ComponentType<Record<string, unknown>>,
  blockquote: (({ children }) => (
    <Box
      component="blockquote"
      sx={{
        mt: 3,
        mb: 3,
        pl: 2.5,
        py: 1,
        borderLeft: '3px solid',
        borderColor: 'primary.main',
        bgcolor: 'rgba(78, 205, 196, 0.05)',
        borderRadius: '0 8px 8px 0',
        fontStyle: 'italic',
        '& p': { mt: '0 !important', color: 'text.secondary' },
      }}
    >
      {children}
    </Box>
  )) as ComponentType<Record<string, unknown>>,
  pre: (({ children }) => <CodeBlock>{children}</CodeBlock>) as ComponentType<Record<string, unknown>>,
  code: (({ children, className }) =>
    className ? (
      <Box component="code" className={className as string}>{children}</Box>
    ) : (
      <InlineCode>{children}</InlineCode>
    )
  ) as ComponentType<Record<string, unknown>>,
  hr: (() => <Divider sx={{ my: 5 }} />) as ComponentType<Record<string, unknown>>,
  img: MdxImage as ComponentType<Record<string, unknown>>,
  Video: MdxVideo as ComponentType<Record<string, unknown>>,
  table: (({ children }) => (
    <Box
      component="div"
      sx={{ overflowX: 'auto', mt: 3, mb: 3 }}
    >
      <Box
        component="table"
        sx={{
          width: '100%',
          borderCollapse: 'collapse',
          '& th, & td': {
            px: 2,
            py: 1.5,
            border: '1px solid',
            borderColor: 'divider',
            textAlign: 'left',
          },
          '& th': {
            bgcolor: 'secondary.main',
            fontWeight: 600,
          },
          '& tr:nth-of-type(even)': {
            bgcolor: 'rgba(33, 38, 56, 0.5)',
          },
        }}
      >
        {children}
      </Box>
    </Box>
  )) as ComponentType<Record<string, unknown>>,
}
