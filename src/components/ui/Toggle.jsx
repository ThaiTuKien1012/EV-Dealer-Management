import { forwardRef } from 'react'
import { motion } from 'framer-motion'
import { cn } from '../../lib/utils'

const Toggle = forwardRef(({
  label,
  className = '',
  ...props
}, ref) => {
  return (
    <label className={cn('flex items-center space-x-3 cursor-pointer', className)}>
      <div className="relative">
        <input
          ref={ref}
          type="checkbox"
          className="sr-only"
          {...props}
        />
        <motion.div
          className={cn(
            'w-11 h-6 rounded-full transition-colors',
            props.checked
              ? 'bg-blue-600'
              : 'bg-gray-300 dark:bg-gray-700'
          )}
          animate={{
            backgroundColor: props.checked ? '#2563eb' : '#d1d5db',
          }}
        >
          <motion.div
            className="w-5 h-5 bg-white rounded-full shadow-md mt-0.5"
            animate={{
              x: props.checked ? 20 : 2,
            }}
            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          />
        </motion.div>
      </div>
      {label && (
        <span className="text-sm text-gray-700 dark:text-gray-300">{label}</span>
      )}
    </label>
  )
})

Toggle.displayName = 'Toggle'

export default Toggle

