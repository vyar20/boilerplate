import z from 'zod'
import { signInValidation } from './sign-in-validation'

export const requestPasswordValidation = signInValidation.extend({
  password: z.string().optional()
})

export type RequestPasswordValidation = z.infer<
  typeof requestPasswordValidation
>
