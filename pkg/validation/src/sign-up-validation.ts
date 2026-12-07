import z from 'zod'
import { signInValidation } from './sign-in-validation'

export const signUpValidation = signInValidation.extend({
  name: z.string({ error: 'Name is required.' }),
  rememberMe: z.boolean().optional()
})

export type SignUpValidation = z.infer<typeof signUpValidation>
