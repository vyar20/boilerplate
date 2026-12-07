import { SignInSectionVideo } from '@/components/sign-in-section-video'
import { SignInThemeSelector } from '@/components/sign-in-theme-selector'
import { SocialProvider } from '@/components/social-provider'
import { Button } from '@/components/ui/button'

import { Form } from '@/components/ui/form'
import { Separator } from '@/components/ui/separator'
import { zodResolver } from '@hookform/resolvers/zod'
import { useSignUpEmail } from '@repo/react/hooks/api/use-sign-up-email'
import { useToggle } from '@repo/react/hooks/use-toggle'
import { passwordRequirement } from '@repo/validation/sign-in-validation'
import {
  type SignUpValidation,
  signUpValidation
} from '@repo/validation/sign-up-validation'
import { cn } from 'cn'
import { Check, Eye, EyeClosed, Lock, Mail, User, X } from 'lucide-react'
import { useForm, useWatch } from 'react-hook-form'
import { Link } from 'react-router'

export const SignUp = () => {
  const { control, handleSubmit } = useForm<SignUpValidation>({
    resolver: zodResolver(signUpValidation),
    defaultValues: {
      email: '',
      name: '',
      password: ''
    }
  })
  const { toggle: showPassword, toggleHandler } = useToggle()

  const { mutate, isPending } = useSignUpEmail()
  const updatedPassword = useWatch({ control, name: 'password' })

  const onSubmitHandler = (inputs: SignUpValidation) => mutate(inputs)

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
            start={<User />}
          />

          <Form
            control={control}
            name='email'
            label='Email'
            autoComplete='current-email'
            placeholder='Enter your email ...'
            start={<Mail />}
          />

          <div className='space-y-2'>
            <Form
              control={control}
              type={showPassword ? 'text' : 'password'}
              name='password'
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
            <div className='grid grid-cols-2'>
              {Object.keys(passwordRequirement).map((key) => (
                <p
                  key={key}
                  className={cn(
                    'inline-flex gap-2 text-sm',
                    passwordRequirement[
                      key as keyof typeof passwordRequirement
                    ].test(updatedPassword)
                      ? 'text-teal-500'
                      : 'text-red-500'
                  )}
                >
                  {passwordRequirement[
                    key as keyof typeof passwordRequirement
                  ].test(updatedPassword) ? (
                    <Check />
                  ) : (
                    <X />
                  )}
                  {
                    passwordRequirement[key as keyof typeof passwordRequirement]
                      .message
                  }
                </p>
              ))}
            </div>
          </div>

          <Button type='submit' full isPending={isPending}>
            Sign Up
          </Button>

          <Link to='/auth/sign-in'>
            <Button type='button' full variant='link'>
              Already have account ? Sign in now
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
