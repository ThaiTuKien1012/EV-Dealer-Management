import { FolderOpen } from 'lucide-react'
import Button from '../Button'
import { motion } from 'framer-motion'

export default function EmptyState({
  title = 'No items found',
  description = 'There are no items to display at this time.',
  actionLabel,
  onAction,
  icon: Icon = FolderOpen,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center py-12 px-4 text-center"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.1, type: 'spring' }}
        className="mb-4"
      >
        <Icon size={64} className="text-gray-400 dark:text-gray-600" />
      </motion.div>
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
        {title}
      </h3>
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-6 max-w-md">
        {description}
      </p>
      {actionLabel && onAction && (
        <Button variant="primary" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </motion.div>
  )
}

