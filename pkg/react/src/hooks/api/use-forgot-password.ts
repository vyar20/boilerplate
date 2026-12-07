import { authClient } from '@repo/auth/auth-client'
import { type ForgotPasswordValidation } from '@repo/validation/forgot-password-validation'
import { useMutation } from '@tanstack/react-query'

export const useForgotPassword = () =>
  useMutation({
    mutationFn: async ({ email }: ForgotPasswordValidation) => {
      const res = await authClient.requestPasswordReset({
        email,
        redirectTo: '/auth/reset-password'
      })

      if (res.error)
        throw {
          title: 'Send email verification failed',
          message: res.error.message
        }

      return {
        ...res.data,
        title: 'Send email verification success',
        message: `Your reset link have sent to your email. Please check your email to reset your password.`
      }
    }
  })
