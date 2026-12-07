import { authClient } from '@repo/auth/auth-client'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { querySession } from './use-get-session'

type ProviderList = 'google' | 'twitter' | 'github'

export const useSignInSocialProvider = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (provider: ProviderList) => {
      const res = await authClient.signIn.social({
        provider,
        callbackURL: '/auth/sign-in'
      })

      if (res.error)
        throw {
          title: 'Sign in failed',
          message: res.error.message
        }

      queryClient.invalidateQueries({ queryKey: querySession })

      return { ...res.data, needToast: false }
    }
  })
}
