import { forwardRef } from 'react'
import { Check } from 'lucide-react'
import { motion } from 'framer-motion'
import { cn } from '../../lib/utils'

const Checkbox = forwardRef(({
  label,
  className = '',
  ...props
}, ref) => {
  return (
    <label className={cn('flex items-center space-x-2 cursor-pointer', className)}>
      <div className="relative">
        <input
          ref={ref}
          type="checkbox"
          className="sr-only"
          {...props}
        />
        <motion.div
          className={cn(
            'w-5 h-5 border-2 rounded flex items-center justify-center transition-colors',
            props.checked
              ? 'bg-blue-600 border-blue-600'
              : 'border-gray-300 dark:border-gray-700 hover:border-blue-500'
          )}
          whileTap={{ scale: 0.9 }}
        >
          {props.checked && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            >
              <Check size={14} className="text-white" />
            </motion.div>
          )}
        </motion.div>
      </div>
      {label && (
        <span className="text-sm text-gray-700 dark:text-gray-300">{label}</span>
      )}
    </label>
  )
})

Checkbox.displayName = 'Checkbox'

export default Checkbox

