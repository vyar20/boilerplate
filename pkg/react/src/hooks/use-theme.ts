import { useContext } from 'react'
import { themeContext } from '../context/theme-context'

export const useTheme = () => {
  const context = useContext(themeContext)

  if (!context)
    throw new Error('useTheme should be wrapped with ThemeProvider.')

  return context
}
