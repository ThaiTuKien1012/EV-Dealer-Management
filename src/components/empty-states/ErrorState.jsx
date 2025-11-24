import { AlertCircle } from 'lucide-react'
import Button from '../Button'
import { motion } from 'framer-motion'

export default function ErrorState({
  title = 'Something went wrong',
  description = 'An error occurred while loading the data.',
  errorCode,
  onRetry,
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
        <AlertCircle size={64} className="text-red-500" />
      </motion.div>
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
        {title}
      </h3>
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
        {description}
      </p>
      {errorCode && (
        <p className="text-xs text-gray-400 dark:text-gray-500 mb-6">
          Error Code: {errorCode}
        </p>
      )}
      {onRetry && (
        <Button variant="primary" onClick={onRetry}>
          Try Again
        </Button>
      )}
    </motion.div>
  )
}

