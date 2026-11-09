import { z } from 'zod'

export const inquirySchema = z.object({
  name:     z.string().min(1, 'Name is required').max(100),
  company:  z.string().max(100).optional(),
  email:    z.string().email('Enter a valid email address'),
  phone:    z.string().max(30).optional(),
  interest: z.enum(['Fresh','Processed','Export','Partnership'], {
    required_error: 'Please select an interest',
  }),
  quantity: z.string().max(100).optional(),
  message:  z.string().max(2000).optional(),
})

