import { logger, logType, sendMail } from '@repo/utils/server-utils'

import { prismaAdapter } from '@better-auth/prisma-adapter'
import { db } from '@repo/db'
import { env } from '@repo/env'
import { p } from '@repo/utils/utils'
import { resetPasswordValidation } from '@repo/validation/reset-password-validation'
import { signUpValidation } from '@repo/validation/sign-up-validation'
import { APIError, betterAuth } from 'better-auth'
import { createAuthMiddleware } from 'better-auth/api'
import {} from 'better-auth/plugins'

const sessionDuration = 60 * 15 // 15 minutes

export const auth = betterAuth({
  database: prismaAdapter(db, { provider: 'postgresql' }),
  baseURL: env.BETTER_AUTH_BASE_URL,
  secret: env.BETTER_AUTH_SECRET,
  advanced: { disableOriginCheck: env.NODE_ENV !== 'production' },
  telemetry: { enabled: false },
  session: { expiresIn: sessionDuration, updateAge: 60 * 5 },
  hooks: {
    before: createAuthMiddleware(async (ctx) => {
      if (ctx.path === '/sign-up/email') {
        const parsed = signUpValidation.safeParse(ctx.body)
        if (!parsed.success)
          throw new APIError('BAD_REQUEST', {
            message: parsed.error.issues[0].message
          })
      }
      if (ctx.path === '/reset-password') {
        const parsed = resetPasswordValidation.safeParse({
          password: ctx.body.newPassword,
          token: ctx.body.token
        })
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
        sendMail({
          to: user.email,
          subject: 'Verify your email address',
          text: `Click the link to verify your email: ${url}`
        })
      )

      if (error) {
        logger.error({
          type: logType.SEND_EMAIL_VERIFICATION_FAILED,
          error
        })
      } else {
        logger.info({
          type: logType.SEND_EMAIL_VERIFICATION_SENT,
          msg: 'Verification email sent.'
        })
      }
    }
  },
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: true,
    sendResetPassword: async ({ user, url }) => {
      if (env.NODE_ENV !== 'production') return console.log(url)

      const [error] = await p(
        sendMail({
          to: user.email,
          subject: 'Reset Password',
          text: `Click the link to reset your password: ${url}`
        })
      )

      if (error) {
        logger.error({
          type: logType.SEND_EMAIL_RESET_PASSWORD_FAILED,
          error
        })
      } else {
        logger.info({
          type: logType.SEND_EMAIL_RESET_PASSWORD_SENT,
          msg: 'Reset password email sent.'
        })
      }
    },
    onPasswordReset: async ({ user }) => {
      logger.info({
        type: logType.RESET_PASSWORD_SUCCESS,
        msg: `Password reset success: (id: ${user.id})`
      })
    }
  },
  socialProviders: {
    google: {
      clientId: env.BETTER_AUTH_GOOGLE_CLIENT_ID,
      clientSecret: env.BETTER_AUTH_GOOGLE_CLIENT_SECRET
    },
    github: {
      clientId: env.BETTER_AUTH_GITHUB_CLIENT_ID,
      clientSecret: env.BETTER_AUTH_GITHUB_CLIENT_SECRET
    },
    twitter: {
      clientId: env.BETTER_AUTH_TWITTER_CLIENT_ID,
      clientSecret: env.BETTER_AUTH_TWITTER_CLIENT_SECRET
    }
  }
})
