import z from 'zod'
import { signInValidation } from './sign-in-validation'

export const resetPassworValidation = signInValidation.extend({
  email: z.string().optional()
})

export type ResetPassworValidation = z.infer<typeof resetPassworValidation>
