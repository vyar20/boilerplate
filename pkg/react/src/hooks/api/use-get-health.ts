import { apiClient } from '@repo/api/api-client'
import { useQuery } from '@tanstack/react-query'

export const useGetHealth = () =>
  useQuery({
    queryKey: ['get-health'],
    queryFn: async () => {
      const res = await apiClient.health.$get()
      if (!res.ok) throw new Error(await res.text())

      return await res.json()
    }
  })
