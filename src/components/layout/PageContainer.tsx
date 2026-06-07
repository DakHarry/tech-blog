import type { ReactNode } from 'react'
import Container from '@mui/material/Container'

interface PageContainerProps {
  children: ReactNode
  maxWidth?: 'sm' | 'md' | 'lg'
}

export default function PageContainer({ children, maxWidth = 'md' }: PageContainerProps) {
  return (
    <Container
      maxWidth={maxWidth}
      sx={{ px: { xs: 2, sm: 3 }, py: { xs: 6, sm: 8 } }}
    >
      {children}
    </Container>
  )
}
