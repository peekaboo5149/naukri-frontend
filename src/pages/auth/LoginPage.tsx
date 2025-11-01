import LoadingOverlay from '@/components/custom/LoadingOverlay'
import { PasswordField } from '@/components/custom/PasswordField'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { authenticate } from '@/helper/auth'
import { cn, showToast } from '@/lib/utils'
import { useGSAP } from '@gsap/react'
import { zodResolver } from '@hookform/resolvers/zod'
import gsap from 'gsap'
import { useRef } from 'react'
import { useForm, type SubmitHandler } from 'react-hook-form'
import { Link } from 'react-router-dom'
import { z } from 'zod'
import { FORGOT_PASSWORD_ROUTE, REGISTER_ROUTE } from './path'

const LoginUserSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z
    .string()
    .min(4, 'Password too short')
    .max(20, 'Password too long'),
})

type LoginUserSchemaType = z.infer<typeof LoginUserSchema>

const LoginPage = () => {
  const emailRef = useRef<HTMLInputElement>(null)
  const passwordRef = useRef<HTMLInputElement>(null)

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginUserSchemaType>({
    resolver: zodResolver(LoginUserSchema),
  })

  useGSAP(() => {
    const shake = (ref: React.RefObject<HTMLDivElement | null>) => {
      if (ref.current) {
        gsap.fromTo(
          ref.current,
          { x: -6 },
          { x: 6, duration: 0.1, yoyo: true, repeat: 5, ease: 'power1.inOut' }
        )
      }
    }

    if (errors.email) shake(emailRef)
    if (errors.password) shake(passwordRef)
  }, [errors])

  const onSubmit: SubmitHandler<LoginUserSchemaType> = async (
    data: LoginUserSchemaType
  ) => {
    try {
      const res = await authenticate(data.email, data.password)
      console.log('data', res)

      if (res.code !== 200) {
        if (res.error?.field === 'email') {
          setError('email', { message: res.error.message })
        } else if (res.error?.field === 'password') {
          setError('password', { message: res.error.message })
        } else if (res.error?.field === 'root') {
          showToast(res.error.message)
        }
      } else {
        showToast('Logged in successfully')
      }
    } catch (err: any) {
      const msg = err instanceof Error ? err.message : String(err)
      showToast(msg)
    }
  }

  return (
    <>
      <LoadingOverlay isLoading={isSubmitting} />
      <section>
        <div className='flex justify-center items-center  min-h-screen p-8'>
          <Card className='bg-transparent backdrop-blur-sm border border-white/20 w-full max-w-sm'>
            <CardHeader className='mb-4'>
              <CardTitle className='flex justify-center text-white drop-shadow-[0_0_4px_rgba(255,255,255,0.3)]'>
                Login to your account
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form noValidate onSubmit={handleSubmit(onSubmit)}>
                <div className='flex flex-col gap-6'>
                  <div className='grid gap-1.5'>
                    <Label htmlFor='email' className='text-white'>
                      Email
                    </Label>
                    <Input
                      {...register('email')}
                      ref={(el) => {
                        register('email').ref(el)
                        emailRef.current = el
                      }}
                      id='email'
                      type='email'
                      placeholder='m@example.com'
                      required
                      className={cn(
                        'pr-10 text-white placeholder:text-gray-400 focus:ring-0',
                        errors.email
                          ? 'border-red-500 focus:border-red-500'
                          : 'focus:border-blue-400'
                      )}
                    />
                    {errors.email && (
                      <p className='text-red-400 text-xs mt-0.5'>
                        {errors.email.message}
                      </p>
                    )}
                  </div>
                  {/* <div className='grid gap-1.5'>
                    <div className='flex items-center justify-between'>
                      <Label htmlFor='password' className='text-white'>
                        Password
                      </Label>
                    </div>

                    <div className='relative'>
                      <Input
                        id='password'
                        {...register('password')}
                        ref={(el) => {
                          register('password').ref(el)
                          passwordRef.current = el
                        }}
                        type={showPassword ? 'text' : 'password'}
                        placeholder='••••••••'
                        required
                        className={cn(
                          'pr-10 text-white placeholder:text-gray-400 focus:ring-0',
                          errors.password
                            ? 'border-red-500 focus:border-red-500'
                            : 'focus:border-blue-400'
                        )}
                      />
                      <button
                        type='button'
                        onClick={() => setShowPassword(!showPassword)}
                        className='absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white'
                      >
                        {showPassword ? (
                          <EyeOff className='w-5 h-5' />
                        ) : (
                          <Eye className='w-5 h-5' />
                        )}
                      </button>
                      {errors.password && (
                        <p className='text-red-400 text-xs mt-0.5'>
                          {errors.password.message}
                        </p>
                      )}
                    </div>
                    <Link
                      to={FORGOT_PASSWORD_ROUTE}
                      className='text-xs flex justify-end underline-offset-4 hover:text-blue-400 text-white'
                    >
                      Forgot your password?
                    </Link>
                  </div> */}
                  <PasswordField
                    id='password'
                    label='Password'
                    ref={(el) => {
                      register('password').ref(el)
                      passwordRef.current = el
                    }}
                    register={register('password')}
                    error={errors.password}
                  >
                    <Link
                      to={FORGOT_PASSWORD_ROUTE}
                      className='text-xs flex justify-end underline-offset-4 hover:text-blue-400 text-white'
                    >
                      Forgot your password?
                    </Link>
                  </PasswordField>
                  <div className='flex flex-col gap-2'>
                    <Button
                      disabled={isSubmitting}
                      type='submit'
                      className='w-full my-0.5 bg-blue-400 hover:bg-blue-700 hover:scale-[1.02] transition-all duration-300'
                    >
                      Login
                    </Button>
                    <Button
                      disabled={isSubmitting}
                      variant='outline'
                      className='w-full border-black-500 text-black-500 hover:bg-red-500 hover:text-white hover:border-red-500 hover:shadow-lg hover:scale-[1.02] transition-all duration-300'
                    >
                      Login with Google
                    </Button>
                  </div>
                </div>
              </form>
            </CardContent>
            <CardFooter className='flex-col'>
              <p className='text-xs text-gray-300'>
                Don&apos;t have an account?{' '}
                <Link
                  to={REGISTER_ROUTE}
                  className='text-white font-semibold cursor-pointer hover:text-blue-400 transition-colors duration-200'
                >
                  Register Here
                </Link>
              </p>
            </CardFooter>
          </Card>
        </div>
      </section>
    </>
  )
}

export default LoginPage
