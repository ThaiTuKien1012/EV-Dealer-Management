import Badge from './Badge'

const statusConfig = {
  pending: { variant: 'warning', label: 'Pending' },
  confirmed: { variant: 'info', label: 'Confirmed' },
  delivered: { variant: 'success', label: 'Delivered' },
  cancelled: { variant: 'error', label: 'Cancelled' },
  archived: { variant: 'default', label: 'Archived' },
}

export default function StatusBadge({ status, className = '' }) {
  const config = statusConfig[status?.toLowerCase()] || statusConfig.pending
  return (
    <Badge variant={config.variant} className={className}>
      {config.label}
    </Badge>
  )
}

