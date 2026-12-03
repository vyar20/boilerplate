import { SignInSectionVideo } from '@/components/sign-in-section-video'
import { SignInThemeSelector } from '@/components/sign-in-theme-selector'
import { SocialProvider } from '@/components/social-provider'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'

import { Form } from '@/components/ui/form'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  type SignInValidation,
  signInValidation
} from '@repo/validation/sign-in-validation'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router'

export const SignIn = () => {
  const { control, getValues, setValue, handleSubmit } =
    useForm<SignInValidation>({
      resolver: zodResolver(signInValidation)
    })

  const onSubmitHandler = (inputs: SignInValidation) => {
    console.log(inputs)
  }

  return (
    <>
      <SignInThemeSelector />
      <div className='grid h-full h-screen grid-cols-2'>
        <SignInSectionVideo />
        <div className='flex flex-1 items-center justify-center'>
          <form
            onSubmit={handleSubmit(onSubmitHandler)}
            className='w-full max-w-md space-y-4'
          >
            <div>
              <h1 className='text-4xl font-semibold'>Hi Welcome Back</h1>
              <h5 className='text-muted-foreground'>
                Please sign in to continue
              </h5>
            </div>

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

            <Label>
              <Checkbox
                defaultChecked={getValues('rememberMe')}
                onCheckedChange={(checked) => setValue('rememberMe', checked)}
              />
              Remember Me
            </Label>

            <Button type='submit' full>
              Sign In
            </Button>

            <Link to='/auth/sign-up'>
              <Button full variant='link'>
                Don't have account ? Sign up now
              </Button>
            </Link>

            <div className='flex items-center justify-center gap-4 overflow-hidden'>
              <Separator />
              <p>OR</p>
              <Separator />
            </div>

            <SocialProvider />
          </form>
        </div>
      </div>
    </>
  )
}
