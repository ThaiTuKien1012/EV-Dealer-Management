import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { cn } from '../../lib/utils'
import { cardHoverVariants } from '../../lib/animations'

export default function FeatureCard({
  icon,
  title,
  description,
  link,
  onLinkClick,
  className = '',
}) {
  return (
    <motion.div
      variants={cardHoverVariants}
      whileHover="hover"
      className={cn(
        'p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-200 dark:border-gray-700',
        className
      )}
    >
      <motion.div
        whileHover={{ rotate: 5, scale: 1.1 }}
        className="mb-4 text-blue-600 dark:text-blue-400"
      >
        {icon}
      </motion.div>
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
        {title}
      </h3>
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
        {description}
      </p>
      {link && (
        <motion.button
          whileHover={{ x: 5 }}
          onClick={onLinkClick}
          className="flex items-center space-x-2 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
        >
          <span className="text-sm font-medium">{link}</span>
          <ArrowRight size={16} />
        </motion.button>
      )}
    </motion.div>
  )
}

