import { SignInSectionVideo } from '@/components/sign-in-section-video'
import { SignInThemeSelector } from '@/components/sign-in-theme-selector'
import { SocialProvider } from '@/components/social-provider'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { useSignInEmail } from '@repo/react/hooks/api/use-sign-in-email'
import { useToggle } from '@repo/react/hooks/use-toggle'

import { Form } from '@/components/ui/form'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  type SignInValidation,
  signInValidation
} from '@repo/validation/sign-in-validation'
import { Eye, EyeClosed, Lock, Mail } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router'

export const SignIn = () => {
  const { control, getValues, setValue, handleSubmit } =
    useForm<SignInValidation>({
      resolver: zodResolver(signInValidation),
      defaultValues: {
        email: '',
        password: '',
        rememberMe: false
      }
    })
  const { toggle: showPassword, toggleHandler } = useToggle()
  const { mutate, isPending } = useSignInEmail()

  const onSubmitHandler = (inputs: SignInValidation) => mutate(inputs)

  return (
    <div className='grid h-full h-screen grid-cols-2'>
      <SignInThemeSelector />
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
            start={<Mail />}
          />

          <Form
            control={control}
            name='password'
            type={showPassword ? 'text' : 'password'}
            label='Password'
            autoComplete='current-password'
            placeholder='Enter your password ...'
            start={<Lock />}
            end={
              <Button size='icon-sm' variant='ghost' onClick={toggleHandler}>
                {showPassword ? <Eye /> : <EyeClosed />}
              </Button>
            }
          />

          <div className='inline-flex w-full justify-between'>
            <Label>
              <Checkbox
                defaultChecked={getValues('rememberMe')}
                onCheckedChange={(checked) => setValue('rememberMe', checked)}
              />
              Remember Me
            </Label>

            <Link to='/auth/forgot-password'>
              <Button variant='link'>Forgot Password</Button>
            </Link>
          </div>

          <Button type='submit' isPending={isPending} full>
            Sign In
          </Button>

          <Link to='/auth/sign-up'>
            <Button type='button' full variant='link'>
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
  )
}
