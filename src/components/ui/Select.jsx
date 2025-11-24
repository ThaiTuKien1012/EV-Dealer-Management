import { forwardRef } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '../../lib/utils'

const Select = forwardRef(({
  className = '',
  error,
  children,
  ...props
}, ref) => {
  return (
    <div className="relative">
      <select
        ref={ref}
        className={cn(
          'w-full px-3 py-2 border rounded-lg appearance-none',
          'focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition',
          'dark:bg-gray-800 dark:text-white dark:border-gray-700',
          error && 'border-red-500 focus:ring-red-500 focus:border-red-500',
          !error && 'border-gray-300 dark:border-gray-700',
          'pr-10',
          className
        )}
        {...props}
      >
        {children}
      </select>
      <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
        <ChevronDown size={20} className="text-gray-400" />
      </div>
    </div>
  )
})

Select.displayName = 'Select'

export default Select

