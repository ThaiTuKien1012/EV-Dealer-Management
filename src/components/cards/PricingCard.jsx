import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { cn } from '../../lib/utils'
import { cardHoverVariants } from '../../lib/animations'
import Button from '../ui/Button'

export default function PricingCard({
  title,
  price,
  period = '/month',
  features = [],
  ctaText = 'Get Started',
  onCtaClick,
  isPopular = false,
  className = '',
}) {
  return (
    <motion.div
      variants={cardHoverVariants}
      whileHover="hover"
      className={cn(
        'relative p-8 bg-white dark:bg-gray-800 rounded-lg shadow-md border-2 border-gray-200 dark:border-gray-700',
        isPopular && 'border-blue-600 dark:border-blue-500',
        className
      )}
    >
      {isPopular && (
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <span className="px-4 py-1 bg-blue-600 text-white text-sm font-semibold rounded-full">
            Most Popular
          </span>
        </div>
      )}

      <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
        {title}
      </h3>
      <div className="mb-6">
        <span className="text-4xl font-bold text-gray-900 dark:text-white">
          ${price}
        </span>
        <span className="text-gray-600 dark:text-gray-400">{period}</span>
      </div>

      <ul className="space-y-3 mb-8">
        {features.map((feature, index) => (
          <li key={index} className="flex items-center space-x-2">
            <Check size={20} className="text-green-600 flex-shrink-0" />
            <span className="text-gray-700 dark:text-gray-300">{feature}</span>
          </li>
        ))}
      </ul>

      <Button
        variant={isPopular ? 'primary' : 'outline'}
        fullWidth
        onClick={onCtaClick}
      >
        {ctaText}
      </Button>
    </motion.div>
  )
}

