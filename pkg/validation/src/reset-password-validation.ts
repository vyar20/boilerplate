import z from 'zod'
import { passwordRequirement } from './sign-in-validation'

export const resetPasswordValidation = z.object({
  password: z
    .string({ error: 'Password required.' })
    .superRefine((val, ctx) => {
      for (const requirement of Object.values(passwordRequirement)) {
        if (!requirement.test(val))
          ctx.addIssue({
            code: 'custom',
            message: requirement.message
          })
      }
    }),
  token: z.string({ error: 'Token is required.' })
})

export type ResetPasswordValidation = z.infer<typeof resetPasswordValidation>
