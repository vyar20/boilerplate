import { pageTitle, router } from '@/routes/router'
import { useEffect } from 'react'

export const TitleProvider = () => {
  useEffect(() => {
    if (pageTitle[router.state.location.pathname as keyof typeof pageTitle])
      document.title =
        pageTitle[router.state.location.pathname as keyof typeof pageTitle]

    return router.subscribe((state) => {
      if (pageTitle[state.location.pathname as keyof typeof pageTitle])
        document.title =
          pageTitle[state.location.pathname as keyof typeof pageTitle]
    })
  }, [])

  return null
}
