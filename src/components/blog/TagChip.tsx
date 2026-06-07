import Chip from '@mui/material/Chip'
import { Link as RouterLink } from 'react-router-dom'

interface TagChipProps {
  label: string
  active?: boolean
  onClick?: () => void
  linkTo?: string
  size?: 'small' | 'medium'
}

export default function TagChip({
  label,
  active = false,
  onClick,
  linkTo,
  size = 'small',
}: TagChipProps) {
  const chipProps = linkTo
    ? { component: RouterLink, to: linkTo, clickable: true }
    : onClick
      ? { onClick, clickable: true }
      : {}

  return (
    <Chip
      label={label}
      size={size}
      variant={active ? 'filled' : 'outlined'}
      color={active ? 'primary' : 'default'}
      {...chipProps}
      sx={{
        borderColor: active ? 'primary.main' : 'divider',
        color: active ? 'primary.contrastText' : 'text.secondary',
        bgcolor: active ? 'primary.main' : 'transparent',
        '&:hover': {
          bgcolor: active ? 'primary.dark' : 'rgba(78, 205, 196, 0.08)',
          borderColor: 'primary.main',
          color: active ? 'primary.contrastText' : 'primary.main',
        },
        transition: 'all 0.15s ease',
        cursor: onClick || linkTo ? 'pointer' : 'default',
      }}
    />
  )
}
