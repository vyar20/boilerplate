import { ForgotPassword } from '@/app/auth/forgot-password'
import { ResetPassword } from '@/app/auth/reset-password'
import { SignIn } from '@/app/auth/sign-in'
import { SignUp } from '@/app/auth/sign-up'
import { NotFound } from '@/app/not-found'
import { UserDashboard } from '@/app/user/user-dashboard'
import { AuthGuard } from '@/components/auth-guard'
import { createBrowserRouter } from 'react-router'

export const pageTitle = {
  '/auth/sign-in': 'Boilerplate | Sign In',
  '/auth/sign-up': 'Boilerplate | Sign Up',
  '/auth/forgot-password': 'Boilerplate | Forgot Password',
  '/auth/reset-password': 'Boilerplate | Reset Password',
  '/user/dashboard': 'Boilerplate | User Dashboard'
}

export const router = createBrowserRouter([
  {
    path: 'auth',
    Component: AuthGuard,
    children: [
      { index: true, Component: NotFound },
      {
        path: 'sign-in',
        Component: SignIn
      },
      {
        path: 'sign-up',
        Component: SignUp
      },
      {
        path: 'forgot-password',
        Component: ForgotPassword
      },
      {
        path: 'reset-password',
        Component: ResetPassword
      },
      {
        path: '*',
        Component: NotFound
      }
    ]
  },
  {
    path: 'user',
    Component: AuthGuard,
    children: [
      { index: true, Component: NotFound },
      {
        path: 'dashboard',
        Component: UserDashboard
      },
      {
        path: '*',
        Component: NotFound
      }
    ]
  },
  {
    path: '*',
    Component: NotFound
  }
])
