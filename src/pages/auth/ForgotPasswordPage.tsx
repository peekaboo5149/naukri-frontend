'use client'

import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { showToast } from '@/lib/utils'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

// 🧩 Validation schema
const schema = z.object({
  email: z.string().email('Please enter a valid email address'),
})

type FormData = z.infer<typeof schema>

const ForgotPasswordPage = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  })

  // 🧠 Mock async request
  const onSubmit = async (data: FormData) => {
    try {
      // simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500))
      console.log(data)
      showToast('Password reset link sent!', 'Check your inbox')
    } catch (err) {
      showToast('Something went wrong', (err as Error).message)
    }
  }

  return (
    <>
      <section className='flex justify-center items-center min-h-screen p-8'>
        <Card className='bg-transparent backdrop-blur-sm border border-white/20 w-full max-w-sm'>
          <CardHeader>
            <CardTitle className='flex justify-center text-white drop-shadow-[0_0_4px_rgba(255,255,255,0.3)]'>
              Forgot Password
            </CardTitle>
            <CardDescription className='text-center text-gray-300 mt-2'>
              Enter your registered email and we’ll send you a reset link.
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form
              noValidate
              onSubmit={handleSubmit(onSubmit)}
              className='space-y-4'
            >
              <div>
                <Input
                  type='email'
                  placeholder='Enter your email'
                  {...register('email')}
                  className='bg-transparent text-white placeholder-gray-400 border-white/20 focus-visible:ring-white/40'
                />
                {errors.email && (
                  <p className='text-sm text-red-400 mt-1'>
                    {errors.email.message}
                  </p>
                )}
              </div>

              <Button
                type='submit'
                className='w-full bg-white text-black hover:bg-gray-100'
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Sending...' : 'Send Reset Link'}
              </Button>
            </form>
          </CardContent>

          <CardFooter className='text-center text-sm text-gray-400 justify-center'>
            <p>We’ll never share your email with anyone.</p>
          </CardFooter>
        </Card>
      </section>
    </>
  )
}

export default ForgotPasswordPage
