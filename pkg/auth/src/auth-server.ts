import { prismaAdapter } from '@better-auth/prisma-adapter'
import { db } from '@repo/db'
import { env } from '@repo/env'
import { p } from '@repo/utils/client-utils'
import { logger, sendEmail } from '@repo/utils/server-utils'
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
  emailVerification: {
    sendVerificationEmail: async ({ url, user }) => {
      if (env.NODE_ENV !== 'production') return console.log(url)

      const [error] = await p(
        sendEmail({
          to: user.email,
          text: `Hi ${user.name}, Open this link to activate your account ${url}`
        })
      )

      if (error)
        return logger.error({
          error,
          message: 'Failed to send email verification.'
        })

      logger.info({
        message: `Email verification sent.`,
        data: {
          userId: user.id
        }
      })
    }
  },

  emailAndPassword: {
    enabled: true,
    requireEmailVerification: true
  }
})
