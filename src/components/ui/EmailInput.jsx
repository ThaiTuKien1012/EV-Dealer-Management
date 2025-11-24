import { Mail } from 'lucide-react'
import Input from './Input'
import { forwardRef } from 'react'

const EmailInput = forwardRef(({ className = '', error, ...props }, ref) => {
  return (
    <Input
      ref={ref}
      type="email"
      icon={<Mail size={18} />}
      iconPosition="left"
      error={error}
      className={className}
      {...props}
    />
  )
})

EmailInput.displayName = 'EmailInput'

export default EmailInput

