import { motion } from 'framer-motion'
import Avatar from './Avatar'
import { cn } from '../../lib/utils'

export default function AvatarGroup({
  users = [],
  maxVisible = 3,
  size = 'md',
  className = '',
  onMoreClick,
}) {
  const visibleUsers = users.slice(0, maxVisible)
  const remainingCount = users.length - maxVisible

  return (
    <div className={cn('flex items-center', className)}>
      {visibleUsers.map((user, index) => (
        <motion.div
          key={user.id || index}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: index * 0.1 }}
          className={cn(
            'relative',
            index > 0 && '-ml-2'
          )}
          style={{ zIndex: visibleUsers.length - index }}
        >
          <Avatar
            src={user.avatar}
            name={user.name}
            size={size}
            status={user.status}
            className="border-2 border-white dark:border-gray-800"
          />
        </motion.div>
      ))}
      {remainingCount > 0 && (
        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          onClick={onMoreClick}
          className={cn(
            'relative -ml-2 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 border-2 border-white dark:border-gray-800 font-semibold hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors',
            size === 'sm' && 'w-8 h-8 text-xs',
            size === 'md' && 'w-10 h-10 text-sm',
            size === 'lg' && 'w-12 h-12 text-base',
            size === 'xl' && 'w-16 h-16 text-lg'
          )}
        >
          +{remainingCount}
        </motion.button>
      )}
    </div>
  )
}

