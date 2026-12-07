import { Button } from '@/components/ui/button'
import { useGetSession } from '@repo/react/hooks/api/use-get-session'
import { useSignOut } from '@repo/react/hooks/api/use-sign-out'

export const UserDashboard = () => {
  const { data } = useGetSession()
  const { mutate, isPending } = useSignOut()
  return (
    <>
      <div className='flex h-screen w-full flex-col items-center justify-center'>
        <div className='w-full max-w-xs'>
          <pre>{JSON.stringify(data, null, 2)}</pre>

          <Button full isPending={isPending} onClick={() => mutate()}>
            Sign Out
          </Button>
        </div>
      </div>
    </>
  )
}
