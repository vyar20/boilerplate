import z from 'zod'

export const passwordRequirement = {
  lowercase: {
    test: (input: string) => /[a-z]/.test(input),
    message: 'Password should have at least 1 lowercase.'
  },
  uppercase: {
    test: (input: string) => /[A-Z]/.test(input),
    message: 'Password should have at least 1 uppercase.'
  },
  number: {
    test: (input: string) => /[0-9]/.test(input),
    message: 'Password should have at least 1 number.'
  },
  symbol: {
    test: (input: string) => /[^A-Za-z0-9\s]/.test(input),
    message: 'Password should have at least 1 symbol.'
  },
  minChars: {
    test: (input: string) => input.length >= 12,
    message: 'Password should have at least 12 characters.'
  }
}

export const signInValidation = z.object({
  email: z.email({ error: 'Invalid email format.' }),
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
  rememberMe: z.boolean()
})

export type SignInValidation = z.infer<typeof signInValidation>
