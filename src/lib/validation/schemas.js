import { z } from 'zod'

/**
 * Login form validation schema
 */
export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
})

/**
 * Order creation validation schema
 */
export const orderSchema = z.object({
  customer: z.string().min(1, 'Customer is required'),
  vehicle: z.string().min(1, 'Vehicle is required'),
  qty: z.number().min(1, 'Quantity must be at least 1').max(10, 'Quantity cannot exceed 10'),
  paymentMethod: z.enum(['Cash', 'Installment'], {
    errorMap: () => ({ message: 'Please select a payment method' }),
  }),
  discount: z.number().min(0).max(100).optional(),
})

/**
 * Customer validation schema
 */
export const customerSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  phone: z.string().min(1, 'Phone is required'),
  email: z.string().email('Invalid email address'),
  dealership: z.string().min(1, 'Dealership is required'),
  notes: z.string().optional(),
})

/**
 * Vehicle validation schema
 */
export const vehicleSchema = z.object({
  model: z.string().min(1, 'Model is required'),
  variant: z.string().min(1, 'Variant is required'),
  color: z.string().min(1, 'Color is required'),
  price: z.number().min(0, 'Price must be greater than 0'),
  engine: z.string().min(1, 'Engine type is required'),
  power: z.string().min(1, 'Power output is required'),
  battery: z.string().min(1, 'Battery capacity is required'),
  range: z.string().min(1, 'Range is required'),
  acceleration: z.string().min(1, 'Acceleration is required'),
  status: z.enum(['active', 'discontinued']),
})

/**
 * Filter validation schema
 */
export const filterSchema = z.object({
  dateFrom: z.string().optional(),
  dateTo: z.string().optional(),
  status: z.string().optional(),
  dealership: z.string().optional(),
})

// Export types (for TypeScript-like usage in JSDoc)
/**
 * @typedef {z.infer<typeof loginSchema>} LoginForm
 * @typedef {z.infer<typeof orderSchema>} OrderForm
 * @typedef {z.infer<typeof customerSchema>} CustomerForm
 * @typedef {z.infer<typeof vehicleSchema>} VehicleForm
 * @typedef {z.infer<typeof filterSchema>} FilterForm
 */

