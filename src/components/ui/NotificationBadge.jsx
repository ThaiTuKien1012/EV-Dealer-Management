import { motion } from 'framer-motion'
import { cn } from '../../lib/utils'

export default function NotificationBadge({
  count,
  max = 99,
  size = 'md',
  className = '',
}) {
  const sizes = {
    sm: 'w-4 h-4 text-xs',
    md: 'w-5 h-5 text-xs',
    lg: 'w-6 h-6 text-sm',
  }

  const displayCount = count > max ? `${max}+` : count

  return (
    <motion.div
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      className={cn(
        'absolute -top-1 -right-1 bg-red-600 text-white rounded-full flex items-center justify-center font-bold',
        sizes[size],
        className
      )}
    >
      <motion.span
        animate={{
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
        }}
      >
        {displayCount}
      </motion.span>
    </motion.div>
  )
}

