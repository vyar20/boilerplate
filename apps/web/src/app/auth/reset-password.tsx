import { SignInSectionVideo } from '@/components/sign-in-section-video'
import { SignInThemeSelector } from '@/components/sign-in-theme-selector'
import { Button } from '@/components/ui/button'
import { Form } from '@/components/ui/form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useResetPassword } from '@repo/react/hooks/api/use-reset-password'
import { useToggle } from '@repo/react/hooks/use-toggle'
import {
  type ResetPasswordValidation,
  resetPasswordValidation
} from '@repo/validation/reset-password-validation'
import { passwordRequirement } from '@repo/validation/sign-in-validation'
import { cn } from 'cn'
import { Check, ChevronLeft, Eye, EyeClosed, Lock, X } from 'lucide-react'
import { useForm, useWatch } from 'react-hook-form'
import { useNavigate, useSearchParams } from 'react-router'

export const ResetPassword = () => {
  const [searchParams] = useSearchParams()
  const { control, handleSubmit } = useForm<ResetPasswordValidation>({
    resolver: zodResolver(resetPasswordValidation),
    defaultValues: {
      token: searchParams.get('token') ?? '',
      password: ''
    }
  })
  const { toggle: showPassword, toggleHandler } = useToggle()

  const { mutate, isPending } = useResetPassword()
  const updatedPassword = useWatch({
    control,
    name: 'password'
  })
  const navigate = useNavigate()

  const onSubmitHandler = (inputs: ResetPasswordValidation) => mutate(inputs)
  return (
    <div className='grid h-full h-screen grid-cols-2'>
      <SignInThemeSelector />
      <SignInSectionVideo />
      <div className='flex flex-1 items-center justify-center'>
        <form
          onSubmit={handleSubmit(onSubmitHandler)}
          className='w-full max-w-md space-y-4'
        >
          <Button
            size='icon'
            variant='outline'
            onClick={() => navigate('/auth/sign-in')}
            className='mr-auto'
          >
            <ChevronLeft />
          </Button>
          <div>
            <h1 className='text-4xl font-semibold'>Reset your password?</h1>
            <h5 className='text-muted-foreground'>
              Enter your new password to reset your password.
            </h5>
          </div>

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

          <Button type='submit' isPending={isPending} full>
            Reset Password <Lock />
          </Button>
        </form>
      </div>
    </div>
  )
}
