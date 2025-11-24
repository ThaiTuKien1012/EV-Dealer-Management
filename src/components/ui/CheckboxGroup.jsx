import { useState } from 'react'
import Checkbox from './Checkbox'

export default function CheckboxGroup({
  options = [],
  value = [],
  onChange,
  label,
  className = '',
}) {
  const handleToggle = (optionValue) => {
    const newValue = value.includes(optionValue)
      ? value.filter((v) => v !== optionValue)
      : [...value, optionValue]
    onChange?.(newValue)
  }

  const allChecked = options.length > 0 && value.length === options.length
  const someChecked = value.length > 0 && value.length < options.length

  const handleToggleAll = () => {
    if (allChecked) {
      onChange?.([])
    } else {
      onChange?.(options.map((opt) => opt.value))
    }
  }

  return (
    <div className={className}>
      {label && (
        <div className="mb-3">
          <Checkbox
            checked={allChecked}
            ref={(el) => {
              if (el) el.indeterminate = someChecked
            }}
            onChange={handleToggleAll}
            label={label}
          />
        </div>
      )}
      <div className="space-y-2">
        {options.map((option) => (
          <Checkbox
            key={option.value}
            checked={value.includes(option.value)}
            onChange={() => handleToggle(option.value)}
            label={option.label}
            disabled={option.disabled}
          />
        ))}
      </div>
    </div>
  )
}

