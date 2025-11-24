import { motion } from 'framer-motion'
import { cn } from '../../lib/utils'
import { cardHoverVariants } from '../../lib/animations'

export default function GlassCard({
  children,
  className = '',
  onClick,
}) {
  return (
    <motion.div
      variants={cardHoverVariants}
      whileHover="hover"
      onClick={onClick}
      className={cn(
        'p-6 rounded-lg backdrop-blur-md bg-white/10 dark:bg-gray-900/10',
        'border border-white/20 dark:border-gray-700/20',
        'shadow-lg',
        onClick && 'cursor-pointer',
        className
      )}
    >
      {children}
    </motion.div>
  )
}

