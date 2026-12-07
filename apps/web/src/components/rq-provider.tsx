import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useState, type FC, type ReactNode } from 'react'
import { toast } from './ui/toast'

type RqProviderProps = {
  children?: ReactNode
}

type Data = {
  title: string
  message: string
  needToast?: boolean
}

export const RqProvider: FC<RqProviderProps> = ({ children }) => {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          mutations: {
            onError: (error) => {
              toast.add({
                type: 'error',
                title: (error as unknown as { title: string }).title,
                description: error.message
              })
            },
            onSuccess: (data) => {
              if ((data as Data).needToast !== false) {
                toast.add({
                  type: 'success',
                  title: (data as Data)?.title,
                  description: (data as Data)?.message
                })
              }
            }
          }
        }
      })
  )

  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  )
}
