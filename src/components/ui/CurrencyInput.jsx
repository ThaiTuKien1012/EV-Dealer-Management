import { forwardRef } from 'react'
import Input from './Input'
import { DollarSign } from 'lucide-react'
import { cn } from '../../lib/utils'

const CurrencyInput = forwardRef(({ value, onChange, className = '', ...props }, ref) => {
  const handleChange = (e) => {
    const numericValue = e.target.value.replace(/[^0-9.]/g, '')
    if (onChange) {
      onChange({
        ...e,
        target: { ...e.target, value: numericValue },
      })
    }
  }

  const formattedValue = value
    ? new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
      }).format(value)
    : ''

  return (
    <Input
      ref={ref}
      type="text"
      value={formattedValue}
      onChange={handleChange}
      icon={<DollarSign size={18} />}
      iconPosition="left"
      className={className}
      {...props}
    />
  )
})

CurrencyInput.displayName = 'CurrencyInput'

export default CurrencyInput

