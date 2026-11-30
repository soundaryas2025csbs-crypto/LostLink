import { z } from 'zod'

export const reportSchema = z.object({
  itemName: z
    .string()
    .trim()
    .min(1, 'Item name is required'),

  description: z
    .string()
    .trim()
    .min(10, 'Description must contain at least 10 characters'),

  location: z
    .string()
    .trim()
    .min(1, 'Location is required'),

  date: z
    .string()
    .min(1, 'Date is required'),

  type: z
    .enum(['Lost', 'Found'], { error: 'Please select Lost or Found' }),

  contact: z
    .string()
    .trim()
    .regex(/^[0-9]{10}$/, 'Enter a valid 10-digit contact number')
})