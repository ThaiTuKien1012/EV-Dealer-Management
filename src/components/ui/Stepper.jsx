import { Check } from 'lucide-react'
import { motion } from 'framer-motion'
import { cn } from '../../lib/utils'

export default function Stepper({
  steps,
  currentStep,
  orientation = 'horizontal',
  className = '',
}) {
  return (
    <div
      className={cn(
        'flex',
        orientation === 'horizontal' ? 'flex-row items-center' : 'flex-col',
        className
      )}
    >
      {steps.map((step, index) => {
        const isCompleted = index < currentStep
        const isCurrent = index === currentStep
        const isPending = index > currentStep

        return (
          <div
            key={step.id}
            className={cn(
              'flex items-center',
              orientation === 'horizontal' ? 'flex-row' : 'flex-col'
            )}
          >
            <div className="flex items-center">
              <motion.div
                initial={false}
                animate={{
                  scale: isCurrent ? 1.1 : 1,
                }}
                className={cn(
                  'w-10 h-10 rounded-full flex items-center justify-center font-semibold border-2 transition-colors',
                  isCompleted &&
                    'bg-blue-600 border-blue-600 text-white',
                  isCurrent &&
                    'bg-blue-600 border-blue-600 text-white',
                  isPending &&
                    'bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-700 text-gray-400'
                )}
              >
                {isCompleted ? (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  >
                    <Check size={20} />
                  </motion.div>
                ) : (
                  index + 1
                )}
              </motion.div>
              <div
                className={cn(
                  orientation === 'horizontal' ? 'ml-4' : 'mt-2 text-center',
                  'min-w-[100px]'
                )}
              >
                <div
                  className={cn(
                    'font-medium',
                    isCurrent
                      ? 'text-blue-600 dark:text-blue-400'
                      : isCompleted
                      ? 'text-gray-900 dark:text-white'
                      : 'text-gray-400'
                  )}
                >
                  {step.title}
                </div>
                {step.description && (
                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    {step.description}
                  </div>
                )}
              </div>
            </div>
            {index < steps.length - 1 && (
              <div
                className={cn(
                  orientation === 'horizontal'
                    ? 'w-16 h-0.5 mx-4'
                    : 'w-0.5 h-16 my-4',
                  isCompleted ? 'bg-blue-600' : 'bg-gray-300 dark:bg-gray-700'
                )}
              />
            )}
          </div>
        )
      })}
    </div>
  )
}

