import { useFormContext, useFormState } from 'react-hook-form';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../lib/utils';

const TextInput = ({
  name,
  label,
  required = false,
  type = 'text',
  placeholder,
  disabled = false,
  showSuccess = false,
}) => {
  const { register, watch } = useFormContext();
  const { errors, touchedFields } = useFormState();
  const value = watch(name);
  const hasError = errors[name];
  const isTouched = touchedFields[name];
  const isValid = !hasError && isTouched && value && showSuccess;

  return (
    <div className="w-full">
      {label && (
        <label htmlFor={name} className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      <div className="relative">
        <input
          id={name}
          type={type}
          {...register(name, { required: required ? `${label} is required` : false })}
          placeholder={placeholder}
          disabled={disabled}
          className={cn(
            'w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all',
            'dark:bg-gray-800 dark:text-white dark:border-gray-700',
            hasError && 'border-red-500 focus:ring-red-500 focus:border-red-500',
            isValid && 'border-green-500 focus:ring-green-500 focus:border-green-500',
            !hasError && !isValid && 'border-gray-300 dark:border-gray-700',
            disabled && 'bg-gray-100 dark:bg-gray-900 cursor-not-allowed opacity-50'
          )}
        />
        <AnimatePresence>
          {isValid && (
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              className="absolute right-3 top-1/2 -translate-y-1/2"
            >
              <CheckCircle2 size={20} className="text-green-500" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <AnimatePresence>
        {hasError && (
          <motion.p
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            className="mt-1 text-sm text-red-500 flex items-center space-x-1"
          >
            <AlertCircle size={14} />
            <span>{errors[name].message}</span>
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
};

export default TextInput;

