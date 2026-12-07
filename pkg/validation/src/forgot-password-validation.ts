import z from 'zod'

export const forgotPasswordValidation = z.object({
  email: z.email({ error: 'Invalid email format.' })
})

export type ForgotPasswordValidation = z.infer<typeof forgotPasswordValidation>
