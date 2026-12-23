import { prismaAdapter } from '@better-auth/prisma-adapter'
import { db } from '@repo/db'
import { env } from '@repo/env'
import { signUpValidation } from '@repo/validations/sign-up-validation'
import { betterAuth } from 'better-auth'
import { APIError, createAuthMiddleware } from 'better-auth/api'

export const auth = betterAuth({
  database: prismaAdapter(db, { provider: 'postgresql' }),
  baseURL: env.BETTER_AUTH_BASE_URL,
  secret: env.BETTER_AUTH_SECRET,
  hooks: {
    before: createAuthMiddleware(async (ctx) => {
      if (ctx.path === '/sign-up/email') {
        const parsed = signUpValidation.safeParse(ctx.body)

        if (!parsed.success)
          return new APIError('BAD_REQUEST', {
            message: parsed.error.message[0]
          })
      }
    })
  },

  emailAndPassword: {
    enabled: true
  }
})
