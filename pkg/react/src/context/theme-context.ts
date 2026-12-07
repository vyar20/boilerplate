import { createContext, type Dispatch, type SetStateAction } from 'react'

export type ThemeContext = {
  theme: 'dark' | 'light' | 'system'
  setTheme: Dispatch<SetStateAction<ThemeContext['theme']>>
}

export const themeContext = createContext<ThemeContext>({
  theme: 'system',
  setTheme: () => {}
})
