import { useGetSession } from '@repo/react/hooks/api/use-get-session'
import { protectedRoutes } from '@repo/utils/utils'
import { Navigate, Outlet, useLocation } from 'react-router'
import { LoadingPage } from './loading-page'

export const AuthGuard = () => {
  const { data, isPending } = useGetSession()
  const { pathname, state } = useLocation()

  const previousPage = state?.from?.startsWith('/auth')
    ? undefined
    : state?.from

  if (isPending) return <LoadingPage />

  if (
    !data &&
    (protectedRoutes.some((e) => pathname.startsWith(e)) ||
      pathname === '/auth')
  )
    return <Navigate to='/auth/sign-in' state={{ from: previousPage }} />

  if (data && pathname.startsWith('/auth'))
    return (
      <Navigate
        to={previousPage ?? '/user/dashboard'}
        state={{ from: previousPage }}
      />
    )

  return <Outlet />
}
