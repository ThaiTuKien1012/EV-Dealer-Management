import { Clock } from 'lucide-react'
import Input from './Input'
import { forwardRef } from 'react'

const TimeInput = forwardRef(({ className = '', ...props }, ref) => {
  return (
    <Input
      ref={ref}
      type="time"
      icon={<Clock size={18} />}
      iconPosition="left"
      className={className}
      {...props}
    />
  )
})

TimeInput.displayName = 'TimeInput'

export default TimeInput

