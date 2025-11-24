import { motion } from 'framer-motion'
import { cn } from '../../lib/utils'

export default function SkeletonLoader({
  width = '100%',
  height = '1rem',
  rounded = true,
  className = '',
}) {
  return (
    <motion.div
      animate={{
        opacity: [0.5, 1, 0.5],
      }}
      transition={{
        duration: 1.5,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      className={cn(
        'bg-gray-200 dark:bg-gray-700',
        rounded && 'rounded',
        className
      )}
      style={{ width, height }}
    />
  )
}

