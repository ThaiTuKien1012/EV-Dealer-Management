import { forwardRef } from 'react'
import { cn } from '../../lib/utils'

const Input = forwardRef(({
  type = 'text',
  className = '',
  error,
  success,
  icon,
  iconPosition = 'left',
  ...props
}, ref) => {
  return (
    <div className="relative">
      {icon && iconPosition === 'left' && (
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
          {icon}
        </div>
      )}
      <input
        ref={ref}
        type={type}
        className={cn(
          'w-full px-3 py-2 border rounded-lg bg-white dark:bg-gray-800',
          'focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition',
          'text-gray-900 dark:text-white',
          'border-gray-300 dark:border-gray-700',
          error && 'border-red-500 focus:ring-red-500 focus:border-red-500',
          success && 'border-green-500 focus:ring-green-500 focus:border-green-500',
          icon && iconPosition === 'left' && 'pl-10',
          icon && iconPosition === 'right' && 'pr-10',
          className
        )}
        {...props}
      />
      {icon && iconPosition === 'right' && (
        <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
          {icon}
        </div>
      )}
    </div>
  )
})

Input.displayName = 'Input'

export default Input

