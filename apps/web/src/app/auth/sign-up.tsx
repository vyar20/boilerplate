import { SignInSectionVideo } from '@/components/sign-in-section-video'
import { SignInThemeSelector } from '@/components/sign-in-theme-selector'
import { SocialProvider } from '@/components/social-provider'
import { Button } from '@/components/ui/button'

import { Form } from '@/components/ui/form'
import { Separator } from '@/components/ui/separator'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  type SignUpValidation,
  signUpValidation
} from '@repo/validation/sign-up-validation'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router'

export const SignUp = () => {
  const { control } = useForm<SignUpValidation>({
    resolver: zodResolver(signUpValidation)
  })

  return (
    <>
      <SignInThemeSelector />
      <div className='grid h-full h-screen grid-cols-2'>
        <SignInSectionVideo />

        <div className='flex flex-1 items-center justify-center'>
          <div className='w-full max-w-md space-y-4'>
            <div>
              <h1 className='text-4xl font-semibold'>Register your account</h1>
              <h5 className='text-muted-foreground'>
                Fill up form to register your account
              </h5>
            </div>

            <Form
              control={control}
              name='name'
              label='Name'
              placeholder='Enter your name ...'
            />

            <Form
              control={control}
              name='email'
              label='Email'
              autoComplete='current-email'
              placeholder='Enter your email ...'
            />

            <Form
              control={control}
              name='password'
              label='Password'
              autoComplete='current-password'
              placeholder='Enter your password ...'
            />

            <Button full>Sign Up</Button>

            <Link to='/auth/sign-in'>
              <Button full variant='link'>
                Already have account ? Sign in now
              </Button>
            </Link>

            <div className='flex items-center justify-center gap-4 overflow-hidden'>
              <Separator />
              <p>OR</p>
              <Separator />
            </div>

            <SocialProvider />
          </div>
        </div>
      </div>
    </>
  )
}
