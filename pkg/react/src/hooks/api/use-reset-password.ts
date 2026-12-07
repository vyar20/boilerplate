import { authClient } from '@repo/auth/auth-client'
import { type ResetPasswordValidation } from '@repo/validation/reset-password-validation'
import { useMutation } from '@tanstack/react-query'

export const useResetPassword = () =>
  useMutation({
    mutationFn: async ({ password, token }: ResetPasswordValidation) => {
      const res = await authClient.resetPassword({
        token,
        newPassword: password
      })

      if (res.error)
        throw {
          title: 'Reset password failed',
          message: res.error.message
        }

      return {
        ...res.data,
        title: 'Reset password success',
        message: `Your password has been reset. Please sign in to your account.`
      }
    }
  })
