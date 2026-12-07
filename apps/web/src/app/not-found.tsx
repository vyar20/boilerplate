import { Button } from '@/components/ui/button'
import { useNavigate } from 'react-router'

export const NotFound = () => {
  const navigate = useNavigate()

  return (
    <>
      <title>Boilerplate | Not Found</title>
      <div className='relative flex h-screen items-center justify-center'>
        <h1 className='text-muted-foreground/20 text-[20rem]'>404</h1>
        <div className='absolute z-10 p-4'>
          <h1 className='text-muted-foreground text-center text-4xl font-bold'>
            Oopss...
          </h1>
          <h1 className='text-muted-foreground text-2xl font-bold'>
            Sorry we cannot found page you looking.
          </h1>
          <Button variant='link' full onClick={() => navigate('/')}>
            Back to home page
          </Button>
        </div>
      </div>
    </>
  )
}
