import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'
import type { ThemeContext } from '@repo/react/context/theme-context'
import { useTheme } from '@repo/react/hooks/use-theme'
import { Laptop, Moon, Sun } from 'lucide-react'
import type { FC, ReactNode } from 'react'
import { Button } from './ui/button'

type SignInThemeSelectorProps = {
  children?: ReactNode
}

const themeIcons = {
  light: <Sun />,
  dark: <Moon />,
  system: <Laptop />
}

export const SignInThemeSelector: FC<SignInThemeSelectorProps> = () => {
  const { setTheme } = useTheme()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button variant='outline' className='fixed top-4 right-4'>
            Theme
          </Button>
        }
      />

      <DropdownMenuContent>
        <DropdownMenuGroup>
          <DropdownMenuLabel>Theme</DropdownMenuLabel>
          <DropdownMenuSeparator />
          {Object.keys(themeIcons).map((key) => (
            <DropdownMenuItem
              key={key}
              onClick={() => setTheme(key as ThemeContext['theme'])}
              className='capitalize'
            >
              {themeIcons[key as keyof typeof themeIcons]} {key}
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
