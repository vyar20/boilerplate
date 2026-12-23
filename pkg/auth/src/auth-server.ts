import { prismaAdapter } from '@better-auth/prisma-adapter'
import { db } from '@repo/db'
import { env } from '@repo/env'
import { p } from '@repo/utils/client-utils'
import { logger, sendEmail } from '@repo/utils/server-utils'
import { requestPasswordValidation } from '@repo/validations/auth/request-password-reset-validation'
import { resetPassworValidation } from '@repo/validations/auth/reset-password-validation'
import { signInValidation } from '@repo/validations/auth/sign-in-validation'
import { signUpValidation } from '@repo/validations/auth/sign-up-validation'
import { APIError, betterAuth } from 'better-auth'
import { createAuthMiddleware } from 'better-auth/api'

const pathsValidation = {
  '/sign-up/email': (input: object) => signUpValidation.safeParse(input),
  '/sign-in/email': (input: object) => signInValidation.safeParse(input),
  '/reset-password': (input: object) => resetPassworValidation.safeParse(input),
  '/request-password-reset': (input: object) =>
    requestPasswordValidation.safeParse(input)
} as const

export const auth = betterAuth({
  database: prismaAdapter(db, { provider: 'postgresql' }),
  baseURL: env.BETTER_AUTH_BASE_URL,
  secret: env.BETTER_AUTH_SECRET,
  hooks: {
    before: createAuthMiddleware(async (ctx) => {
      if (Object.keys(pathsValidation).find((e) => e === ctx.path)) {
        const parsed = pathsValidation[
          ctx.path as keyof typeof pathsValidation
        ](ctx.body)

        if (!parsed.success)
          throw new APIError('BAD_REQUEST', {
            message: parsed.error.issues[0].message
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
          text: `Hi ${user.name}, Open this link to activate your account ${url}.`
        })
      )

      if (error)
        return logger.error({
          error,
          message: 'Failed to send email activation account.',
          data: {
            userId: user.id
          }
        })

      logger.info({
        message: `Email activation account sent.`,
        data: {
          userId: user.id
        }
      })
    }
  },
  rateLimit: { enabled: env.NODE_ENV === 'production' },

  emailAndPassword: {
    enabled: true,
    requireEmailVerification: true,
    revokeSessionsOnPasswordReset: true,
    sendResetPassword: async ({ url, user }) => {
      if (env.NODE_ENV !== 'production') return console.log(url)

      const [error] = await p(
        sendEmail({
          to: user.email,
          text: `Hi ${user.name}, Open this link to reset your password ${url}.`
        })
      )

      if (error)
        return logger.error({
          error,
          message: 'Failed to send email reset password.',
          data: {
            userId: user.id
          }
        })

      logger.info({
        message: `Email reset password sent.`,
        data: {
          userId: user.id
        }
      })
    },
    onPasswordReset: async ({ user }) => {
      logger.info({
        message: 'Password reset successfully.',
        data: {
          userId: user.id
        }
      })
    }
  }
})
