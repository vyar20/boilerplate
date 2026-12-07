import { authClient } from '@repo/auth/auth-client'
import { type SignInValidation } from '@repo/validation/sign-in-validation'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { querySession } from './use-get-session'

export const useSignInEmail = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async ({ email, password, rememberMe }: SignInValidation) => {
      const res = await authClient.signIn.email({
        email,
        password,
        rememberMe
      })

      if (res.error)
        throw {
          title: 'Sign in failed',
          message: res.error.message
        }

      queryClient.invalidateQueries({ queryKey: querySession })

      return {
        ...res.data,
        title: 'Sign in success',
        message: `Welcome back ${res.data.user.name}`
      }
    }
  })
}
