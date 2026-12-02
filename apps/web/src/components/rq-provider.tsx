import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useState, type FC, type ReactNode } from 'react'

type RqProviderProps = {
  children?: ReactNode
}

export const RqProvider: FC<RqProviderProps> = ({ children }) => {
  const [queryClient] = useState(() => new QueryClient())

  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  )
}
