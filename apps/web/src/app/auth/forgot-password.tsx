import { SignInSectionVideo } from '@/components/sign-in-section-video'
import { SignInThemeSelector } from '@/components/sign-in-theme-selector'
import { Button } from '@/components/ui/button'
import { Form } from '@/components/ui/form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForgotPassword } from '@repo/react/hooks/api/use-forgot-password'
import {
  type ForgotPasswordValidation,
  forgotPasswordValidation
} from '@repo/validation/forgot-password-validation'
import { ChevronLeft, Mail } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router'

export const ForgotPassword = () => {
  const { control, handleSubmit } = useForm<ForgotPasswordValidation>({
    resolver: zodResolver(forgotPasswordValidation),
    defaultValues: {
      email: ''
    }
  })
  const { mutate, isPending } = useForgotPassword()
  const navigate = useNavigate()

  const onSubmitHandler = (inputs: ForgotPasswordValidation) => mutate(inputs)

  return (
    <div className='grid h-full h-screen grid-cols-2'>
      <SignInThemeSelector />
      <SignInSectionVideo />
      <div className='flex flex-1 flex-col items-center justify-center'>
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
            <h1 className='text-4xl font-semibold'>Forgot your password?</h1>
            <h5 className='text-muted-foreground'>
              Enter your email to get your reset link.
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

          <Button type='submit' isPending={isPending} full>
            Send Reset Password <Mail />
          </Button>
        </form>
      </div>
    </div>
  )
}
