import z from 'zod'

export const passwordCriteria = {
  uppercase: {
    message: 'Minimal 1 uppercase',
    rule: /[A-Z]/,
    test: (input: string) => passwordCriteria.uppercase.rule.test(input)
  },
  lowercase: {
    message: 'Minimal 1 lowercase',
    rule: /[a-z]/,
    test: (input: string) => passwordCriteria.lowercase.rule.test(input)
  },
  number: {
    message: 'Minimal 1 number',
    rule: /\d/,
    test: (input: string) => passwordCriteria.number.rule.test(input)
  },
  symbol: {
    message: 'Minimal 1 symbol',
    rule: /[^A-Za-z\d\s]/,
    test: (input: string) => passwordCriteria.number.rule.test(input)
  }
} as const

export const signInValidation = z.object({
  email: z.email({
    error: 'Email is required'
  }),
  password: z.string().superRefine((input, ctx) => {
    for (const validation of Object.values(passwordCriteria)) {
      if (!validation.test(input))
        ctx.addIssue({
          code: 'custom',
          message: validation.message
        })
    }
  }),
  rememberMe: z.boolean().optional()
})

export type SignInValidation = z.infer<typeof signInValidation>
