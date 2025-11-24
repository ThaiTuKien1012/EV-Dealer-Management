import { forwardRef, useState } from 'react'
import { cn } from '../../lib/utils'

const Textarea = forwardRef(({
  className = '',
  error,
  success,
  maxLength,
  showCounter = false,
  ...props
}, ref) => {
  const [charCount, setCharCount] = useState(props.value?.length || 0)

  const handleChange = (e) => {
    setCharCount(e.target.value.length)
    if (props.onChange) {
      props.onChange(e)
    }
  }

  return (
    <div>
      <textarea
        ref={ref}
        className={cn(
          'w-full px-3 py-2 border rounded-lg',
          'focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition',
          'dark:bg-gray-800 dark:text-white dark:border-gray-700',
          'resize-y',
          error && 'border-red-500 focus:ring-red-500 focus:border-red-500',
          success && 'border-green-500 focus:ring-green-500 focus:border-green-500',
          !error && !success && 'border-gray-300 dark:border-gray-700',
          className
        )}
        onChange={handleChange}
        {...props}
      />
      {showCounter && maxLength && (
        <div className="mt-1 text-xs text-gray-500 dark:text-gray-400 text-right">
          {charCount}/{maxLength}
        </div>
      )}
    </div>
  )
})

Textarea.displayName = 'Textarea'

export default Textarea

