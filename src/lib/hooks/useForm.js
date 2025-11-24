import { useForm as useReactHookForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'

/**
 * Enhanced useForm hook with Zod validation and loading states
 * @param {Object} options - Form options
 * @param {z.ZodSchema} options.schema - Zod validation schema
 * @param {Object} options.defaultValues - Default form values
 * @returns {Object} Form methods and state
 */
export function useForm({ schema, defaultValues = {} }) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState(null)

  const form = useReactHookForm({
    resolver: schema ? zodResolver(schema) : undefined,
    defaultValues,
    mode: 'onChange', // Real-time validation
  })

  const handleSubmit = async (onSubmit) => {
    return form.handleSubmit(async (data) => {
      try {
        setIsSubmitting(true)
        setSubmitError(null)
        await onSubmit(data)
      } catch (error) {
        setSubmitError(error.message || 'An error occurred')
        throw error
      } finally {
        setIsSubmitting(false)
      }
    })
  }

  return {
    ...form,
    isSubmitting,
    submitError,
    handleSubmit,
  }
}

