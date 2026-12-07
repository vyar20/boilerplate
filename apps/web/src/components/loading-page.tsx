import { cn } from 'cn'
import { Code } from 'lucide-react'
import type { FC, ReactNode } from 'react'

type LoadingPageProps = {
  children?: ReactNode
}

export const LoadingPage: FC<LoadingPageProps> = () => {
  return (
    <div className='flex h-screen w-full items-center justify-center'>
      <div
        className={cn(
          'relative overflow-hidden rounded-md p-6',
          'before:absolute before:inset-1 before:-z-20 before:scale-200 before:animate-spin before:bg-linear-to-b before:from-white before:via-transparent before:to-transparent',
          'after:bg-background after:absolute after:inset-1 after:-z-10 after:scale-110 after:rounded-md'
        )}
      >
        <Code />
      </div>
    </div>
  )
}
