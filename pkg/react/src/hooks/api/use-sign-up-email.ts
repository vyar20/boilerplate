import { authClient } from '@repo/auth/auth-client'
import { type SignUpValidation } from '@repo/validation/sign-up-validation'
import { useMutation } from '@tanstack/react-query'

export const useSignUpEmail = () =>
  useMutation({
    mutationFn: async ({ email, password, name }: SignUpValidation) => {
      const res = await authClient.signUp.email({
        name,
        email,
        password
      })

      if (res.error)
        throw {
          title: 'Sign up Failed',
          message: res.error.message
        }

      return {
        ...res.data,
        title: 'Sign up Success',
        message: `Please check your email to activate your account.`
      }
    }
  })
