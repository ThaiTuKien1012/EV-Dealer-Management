import { motion } from 'framer-motion'
import { cn } from '../../lib/utils'
import { hoverVariants } from '../../lib/animations'

export default function PillButton({
  children,
  selected = false,
  onClick,
  className = '',
}) {
  return (
    <motion.button
      variants={hoverVariants}
      whileHover="hover"
      whileTap="tap"
      onClick={onClick}
      className={cn(
        'px-4 py-2 rounded-full font-medium transition-colors',
        selected
          ? 'bg-blue-600 text-white'
          : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700',
        className
      )}
    >
      {children}
    </motion.button>
  )
}

