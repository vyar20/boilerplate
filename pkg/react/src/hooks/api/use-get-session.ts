import { authClient } from '@repo/auth/auth-client'
import { useQuery } from '@tanstack/react-query'

export const querySession = ['auth', 'get-session']

export const useGetSession = () =>
  useQuery({
    queryKey: querySession,
    queryFn: async () => {
      const res = await authClient.getSession()

      if (res.error)
        throw {
          title: 'Get Session Failed',
          message: res.error.message
        }

      return res.data
    }
  })
