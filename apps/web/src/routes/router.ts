import { SignIn } from '@/app/auth/sign-in'
import { SignUp } from '@/app/auth/sign-up'
import { createBrowserRouter } from 'react-router'

export const router = createBrowserRouter([
  {
    path: 'auth',
    children: [
      {
        path: 'sign-in',
        Component: SignIn
      },
      {
        path: 'sign-up',
        Component: SignUp
      }
    ]
  }
])
