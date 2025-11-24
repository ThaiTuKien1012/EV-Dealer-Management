import { Calendar } from 'lucide-react'
import Input from './Input'
import { forwardRef } from 'react'

const DateInput = forwardRef(({ className = '', ...props }, ref) => {
  return (
    <Input
      ref={ref}
      type="date"
      icon={<Calendar size={18} />}
      iconPosition="left"
      className={className}
      {...props}
    />
  )
})

DateInput.displayName = 'DateInput'

export default DateInput

