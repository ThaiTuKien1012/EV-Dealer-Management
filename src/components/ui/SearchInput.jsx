import { Search, X } from 'lucide-react'
import Input from './Input'
import { forwardRef, useState } from 'react'

const SearchInput = forwardRef(({
  value,
  onChange,
  onClear,
  placeholder = 'Search...',
  className = '',
  ...props
}, ref) => {
  const [internalValue, setInternalValue] = useState(value || '')

  const handleChange = (e) => {
    setInternalValue(e.target.value)
    onChange?.(e)
  }

  const handleClear = () => {
    setInternalValue('')
    onChange?.({ target: { value: '' } })
    onClear?.()
  }

  return (
    <Input
      ref={ref}
      type="text"
      value={internalValue}
      onChange={handleChange}
      placeholder={placeholder}
      icon={<Search size={18} />}
      iconPosition="left"
      className={className}
      {...props}
    >
      {internalValue && (
        <button
          type="button"
          onClick={handleClear}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
        >
          <X size={18} />
        </button>
      )}
    </Input>
  )
})

SearchInput.displayName = 'SearchInput'

export default SearchInput

