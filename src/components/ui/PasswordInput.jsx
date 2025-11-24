import { useState, forwardRef } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import Input from './Input'
import { cn } from '../../lib/utils'

const PasswordInput = forwardRef(({ className = '', error, ...props }, ref) => {
  const [showPassword, setShowPassword] = useState(false)

  return (
    <div className="relative">
      <Input
        ref={ref}
        type={showPassword ? 'text' : 'password'}
        className={cn('pr-10', className)}
        error={error}
        icon={
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        }
        iconPosition="right"
        {...props}
      />
    </div>
  )
})

PasswordInput.displayName = 'PasswordInput'

export default PasswordInput

