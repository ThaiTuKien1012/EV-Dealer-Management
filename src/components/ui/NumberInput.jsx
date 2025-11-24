import { forwardRef } from 'react'
import { ChevronUp, ChevronDown } from 'lucide-react'
import Input from './Input'
import { cn } from '../../lib/utils'

const NumberInput = forwardRef(({
  value,
  onChange,
  min,
  max,
  step = 1,
  className = '',
  ...props
}, ref) => {
  const handleIncrement = () => {
    const newValue = Number(value || 0) + step
    if (max === undefined || newValue <= max) {
      onChange?.({ target: { value: newValue } })
    }
  }

  const handleDecrement = () => {
    const newValue = Number(value || 0) - step
    if (min === undefined || newValue >= min) {
      onChange?.({ target: { value: newValue } })
    }
  }

  return (
    <div className="relative">
      <Input
        ref={ref}
        type="number"
        value={value}
        onChange={onChange}
        min={min}
        max={max}
        step={step}
        className={cn('pr-20', className)}
        {...props}
      />
      <div className="absolute right-1 top-1/2 -translate-y-1/2 flex flex-col">
        <button
          type="button"
          onClick={handleIncrement}
          disabled={max !== undefined && Number(value || 0) >= max}
          className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-t transition-colors disabled:opacity-50"
        >
          <ChevronUp size={16} />
        </button>
        <button
          type="button"
          onClick={handleDecrement}
          disabled={min !== undefined && Number(value || 0) <= min}
          className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-b transition-colors disabled:opacity-50 border-t border-gray-200 dark:border-gray-700"
        >
          <ChevronDown size={16} />
        </button>
      </div>
    </div>
  )
})

NumberInput.displayName = 'NumberInput'

export default NumberInput

