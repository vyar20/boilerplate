import { isBrowser } from '@repo/utils/utils'
import { useEffect, useState, type FC, type ReactNode } from 'react'
import { themeContext, type ThemeContext } from '../context/theme-context'

type ThemeProviderProps = {
  children?: ReactNode
}

export const ThemeProvider: FC<ThemeProviderProps> = ({ children }) => {
  const [theme, setTheme] = useState<ThemeContext['theme']>(() => {
    if (isBrowser)
      return (
        (localStorage.getItem('theme') as ThemeContext['theme']) ?? 'system'
      )

    return 'system'
  })

  useEffect(() => {
    if (isBrowser) {
      const systemDark = window.matchMedia(
        '(prefers-color-scheme: dark)'
      ).matches

      document.querySelector('html')!.classList =
        theme === 'system' ? (systemDark ? 'dark' : 'light') : theme

      localStorage.setItem('theme', theme)
    }
  }, [theme])

  return (
    <themeContext.Provider value={{ theme, setTheme }}>
      {children}
    </themeContext.Provider>
  )
}
