import { RqProvider } from '@/components/rq-provider'
import { TitleProvider } from '@/components/title-provider'
import { Toaster } from '@/components/ui/toast'
import { router } from '@/routes/router'
import '@/styles/globals.css'
import { ThemeProvider } from '@repo/react/components/theme-provider'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <RqProvider>
        <TitleProvider />
        <RouterProvider router={router}></RouterProvider>
        <ReactQueryDevtools />
        <Toaster />
      </RqProvider>
    </ThemeProvider>
  </StrictMode>
)
