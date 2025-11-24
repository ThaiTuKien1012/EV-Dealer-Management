import { motion, AnimatePresence } from 'framer-motion'
import { X, CheckCircle2, AlertCircle, AlertTriangle, Info } from 'lucide-react'
import { cn } from '../../lib/utils'

const icons = {
  success: CheckCircle2,
  error: AlertCircle,
  warning: AlertTriangle,
  info: Info,
}

const colors = {
  success: 'bg-green-500',
  error: 'bg-red-500',
  warning: 'bg-orange-500',
  info: 'bg-blue-500',
}

export default function Toast({ id, type, title, message, onClose, duration = 5000 }) {
  const Icon = icons[type] || Info

  return (
    <motion.div
      initial={{ x: 300, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: 300, opacity: 0 }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      className={cn(
        'flex items-start space-x-3 p-4 rounded-lg shadow-lg min-w-[300px] max-w-md',
        'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700'
      )}
    >
      <div className={cn('p-2 rounded-full', colors[type])}>
        <Icon size={20} className="text-white" />
      </div>
      <div className="flex-1">
        {title && (
          <h4 className="font-semibold text-gray-900 dark:text-white text-sm mb-1">
            {title}
          </h4>
        )}
        <p className="text-sm text-gray-600 dark:text-gray-400">{message}</p>
      </div>
      <button
        onClick={onClose}
        className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
      >
        <X size={18} />
      </button>
    </motion.div>
  )
}

