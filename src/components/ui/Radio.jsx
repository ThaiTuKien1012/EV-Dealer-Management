import { forwardRef } from 'react'
import { motion } from 'framer-motion'
import { cn } from '../../lib/utils'

const Radio = forwardRef(({
  label,
  className = '',
  ...props
}, ref) => {
  return (
    <label className={cn('flex items-center space-x-2 cursor-pointer', className)}>
      <div className="relative">
        <input
          ref={ref}
          type="radio"
          className="sr-only"
          {...props}
        />
        <motion.div
          className={cn(
            'w-5 h-5 border-2 rounded-full flex items-center justify-center transition-colors',
            props.checked
              ? 'border-blue-600'
              : 'border-gray-300 dark:border-gray-700 hover:border-blue-500'
          )}
          whileTap={{ scale: 0.9 }}
        >
          {props.checked && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="w-2.5 h-2.5 bg-blue-600 rounded-full"
            />
          )}
        </motion.div>
      </div>
      {label && (
        <span className="text-sm text-gray-700 dark:text-gray-300">{label}</span>
      )}
    </label>
  )
})

Radio.displayName = 'Radio'

export default Radio

