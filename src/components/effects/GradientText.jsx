import { cn } from '../../lib/utils'
import { gradientText } from '../../lib/gradients'

export default function GradientText({
  children,
  gradient = 'blueToPurple',
  className = '',
}) {
  return (
    <span className={cn(gradientText[gradient], className)}>
      {children}
    </span>
  )
}

