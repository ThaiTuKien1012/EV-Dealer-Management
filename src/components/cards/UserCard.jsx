import { motion } from 'framer-motion'
import { MessageCircle, Phone, UserPlus } from 'lucide-react'
import { cn } from '../../lib/utils'
import { cardHoverVariants } from '../../lib/animations'
import Avatar from '../ui/Avatar'

export default function UserCard({
  user,
  onMessage,
  onCall,
  onAdd,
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
      <div className="flex items-center space-x-4 mb-4">
        <Avatar
          src={user.avatar}
          name={user.name}
          size="lg"
          status={user.status || 'offline'}
        />
        <div className="flex-1">
          <h3 className="font-semibold text-lg text-gray-900 dark:text-white">
            {user.name}
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {user.role || user.title}
          </p>
        </div>
      </div>

      {user.email && (
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
          {user.email}
        </p>
      )}
      {user.phone && (
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
          {user.phone}
        </p>
      )}

      <div className="flex items-center space-x-2 pt-4 border-t border-gray-200 dark:border-gray-700">
        {onMessage && (
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onMessage}
            className="flex-1 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm flex items-center justify-center space-x-1"
          >
            <MessageCircle size={16} />
            <span>Message</span>
          </motion.button>
        )}
        {onCall && (
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onCall}
            className="px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          >
            <Phone size={16} />
          </motion.button>
        )}
        {onAdd && (
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onAdd}
            className="px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          >
            <UserPlus size={16} />
          </motion.button>
        )}
      </div>
    </motion.div>
  )
}

