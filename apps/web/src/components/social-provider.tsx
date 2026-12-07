import { useSignInSocialProvider } from '@repo/react/hooks/api/use-sign-in-social-provider'
import { Button } from './ui/button'

export const SocialProvider = () => {
  const { mutate, isPending } = useSignInSocialProvider()
  return (
    <div className='grid grid-cols-3 gap-4'>
      <Button
        variant='outline'
        isPending={isPending}
        onClick={() => mutate('google')}
      >
        Google
      </Button>
      <Button
        variant='outline'
        isPending={isPending}
        onClick={() => mutate('twitter')}
      >
        Twitter
      </Button>
      <Button
        variant='outline'
        isPending={isPending}
        onClick={() => mutate('github')}
      >
        Github
      </Button>
    </div>
  )
}
