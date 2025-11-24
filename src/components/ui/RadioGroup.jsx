import Radio from './Radio'

export default function RadioGroup({
  options = [],
  value,
  onChange,
  name,
  orientation = 'vertical',
  className = '',
}) {
  return (
    <div
      className={`${
        orientation === 'horizontal' ? 'flex space-x-4' : 'space-y-2'
      } ${className}`}
    >
      {options.map((option) => (
        <Radio
          key={option.value}
          name={name}
          value={option.value}
          checked={value === option.value}
          onChange={() => onChange?.(option.value)}
          label={option.label}
          disabled={option.disabled}
        />
      ))}
    </div>
  )
}

