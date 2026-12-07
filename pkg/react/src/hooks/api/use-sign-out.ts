import { authClient } from '@repo/auth/auth-client'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { querySession } from './use-get-session'

export const useSignOut = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async () => {
      const res = await authClient.signOut()

      if (res.error)
        throw {
          title: 'Sign out failed',
          message: res.error.message
        }

      queryClient.invalidateQueries({ queryKey: querySession })

      return {
        ...res.data,
        title: 'Sign out success',
        message:
          'You can sign in again to your account to continue use the system again.'
      }
    }
  })
}
