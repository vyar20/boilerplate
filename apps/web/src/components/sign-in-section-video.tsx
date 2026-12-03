import type { FC, ReactNode } from 'react'
import { Button } from './ui/button'

type SignInSectionVideoProps = {
  children?: ReactNode
}

export const SignInSectionVideo: FC<SignInSectionVideoProps> = () => {
  return (
    <div className='relative flex-1 items-center p-4'>
      <video
        autoPlay
        muted
        loop
        className='h-full w-full rounded-4xl object-cover'
      >
        <source src='/hero_bg.mp4' />
      </video>

      <div className='absolute bottom-12 z-10 p-4 text-white'>
        <Button
          variant='link'
          onClick={() =>
            window.open('https://github.com/vyar20/boilerplate', '_blank')
          }
          className='text-white'
        >
          @vyar20
        </Button>
        <h1 className='text-4xl font-semibold'>
          Bun + Hono + Vite React Boilerpate
        </h1>
        <h5 className='text-muted-foreground'>All you needs on one place.</h5>
      </div>
    </div>
  )
}
