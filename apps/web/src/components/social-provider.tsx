import { Button } from './ui/button'

export const SocialProvider = () => {
  return (
    <>
      <div className='grid grid-cols-3 gap-4'>
        <Button variant='outline'>Google</Button>
        <Button variant='outline'>Twitter</Button>
        <Button variant='outline'>Github</Button>
      </div>
    </>
  )
}
