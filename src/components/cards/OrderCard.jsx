import { motion } from 'framer-motion'
import { Eye, Edit, Trash2 } from 'lucide-react'
import { cn } from '../../lib/utils'
import { cardHoverVariants } from '../../lib/animations'
import StatusBadge from '../ui/badge/StatusBadge'

export default function OrderCard({
  order,
  onView,
  onEdit,
  onDelete,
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
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="font-semibold text-lg text-gray-900 dark:text-white mb-1">
            {order.id}
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {order.customer}
          </p>
        </div>
        <StatusBadge status={order.status} />
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600 dark:text-gray-400">Vehicle:</span>
          <span className="font-medium text-gray-900 dark:text-white">
            {order.vehicle}
          </span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600 dark:text-gray-400">Date:</span>
          <span className="font-medium text-gray-900 dark:text-white">
            {order.date}
          </span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600 dark:text-gray-400">Total:</span>
          <span className="font-bold text-blue-600 dark:text-blue-400">
            ${order.total?.toLocaleString()}
          </span>
        </div>
      </div>

      <div className="flex items-center space-x-2 pt-4 border-t border-gray-200 dark:border-gray-700">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={onView}
          className="flex-1 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm flex items-center justify-center space-x-1"
        >
          <Eye size={16} />
          <span>View</span>
        </motion.button>
        {onEdit && (
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onEdit}
            className="px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          >
            <Edit size={16} />
          </motion.button>
        )}
        {onDelete && (
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onDelete}
            className="px-3 py-2 border border-red-300 dark:border-red-700 text-red-600 dark:text-red-400 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
          >
            <Trash2 size={16} />
          </motion.button>
        )}
      </div>
    </motion.div>
  )
}

