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
import { usePasswordValidation } from '@/hooks/usePasswordValidation'
import { cn, showToast } from '@/lib/utils'
import { useGSAP } from '@gsap/react'
import { zodResolver } from '@hookform/resolvers/zod'
import gsap from 'gsap'
import { useRef } from 'react'
import { useForm, type SubmitHandler } from 'react-hook-form'
import { Link } from 'react-router-dom'
import { z } from 'zod'
import { LOGIN_ROUTE } from './path'

const RegisterUserSchema = z
  .object({
    fullName: z
      .string()
      .min(1, 'Full name too short')
      .max(20, 'Full name too long'),
    email: z.string().email('Invalid email address'),
    password: z
      .string()
      .min(4, 'Password too short')
      .max(20, 'Password too long'),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  })

type RegisterUserSchemaType = z.infer<typeof RegisterUserSchema>

const RegisterPage = () => {
  const emailRef = useRef<HTMLInputElement>(null)
  const passwordRef = useRef<HTMLInputElement>(null)
  const fullNameRef = useRef<HTMLInputElement>(null)
  const confirmPasswordRef = useRef<HTMLInputElement>(null)

  const {
    register,
    handleSubmit,
    // setError, // todo: Use later
    formState: { errors, isSubmitting },
    watch,
  } = useForm<RegisterUserSchemaType>({
    resolver: zodResolver(RegisterUserSchema),
  })

  const password = watch('password') || ''
  const confirmPassword = watch('confirmPassword') || ''
  const { strength, label, color } = usePasswordValidation(
    password,
    confirmPassword
  )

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
    if (errors.fullName) shake(fullNameRef)
    if (errors.confirmPassword) shake(confirmPasswordRef)
  }, [errors])

  const onSubmit: SubmitHandler<RegisterUserSchemaType> = async (data) => {
    try {
      console.log('Registering user...', data)
      await new Promise((res) => setTimeout(res, 1500))
      showToast('✅ Registered successfully')
    } catch (err: any) {
      const msg = err instanceof Error ? err.message : String(err)
      showToast(`⚠️ ${msg}`)
    }
  }

  return (
    <>
      <LoadingOverlay isLoading={isSubmitting} />
      <section>
        <div className='flex justify-center items-center min-h-screen p-8'>
          <Card className='bg-transparent backdrop-blur-sm border border-white/20 w-full max-w-sm'>
            <CardHeader className='mb-4'>
              <CardTitle className='flex justify-center text-white drop-shadow-[0_0_4px_rgba(255,255,255,0.3)]'>
                Create your account
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form noValidate onSubmit={handleSubmit(onSubmit)}>
                <div className='flex flex-col gap-6'>
                  {/* Full Name */}
                  <div className='grid gap-1.5'>
                    <Label htmlFor='fullName' className='text-white'>
                      Full Name
                    </Label>
                    <Input
                      {...register('fullName')}
                      ref={(el) => {
                        register('fullName').ref(el)
                        fullNameRef.current = el
                      }}
                      id='fullName'
                      type='text'
                      placeholder='John Doe'
                      className={cn(
                        'pr-10 text-white placeholder:text-gray-400 focus:ring-0',
                        errors.fullName
                          ? 'border-red-500 focus:border-red-500'
                          : 'focus:border-blue-400'
                      )}
                    />
                    {errors.fullName && (
                      <p className='text-red-400 text-xs mt-0.5'>
                        {errors.fullName.message}
                      </p>
                    )}
                  </div>

                  {/* Email */}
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

                  {/* Password */}

                  <PasswordField
                    id='password'
                    label='Password'
                    showGuide
                    ref={(el) => {
                      register('password').ref(el)
                      passwordRef.current = el
                    }}
                    register={register('password')}
                    error={errors.password}
                    value={watch('password')}
                    strength={strength}
                    color={color}
                    labelText={label}
                  />

                  {/* Confirm Password */}
                  <PasswordField
                    id='confirmPassword'
                    label='Confirm Password'
                    ref={(el) => {
                      register('confirmPassword').ref(el)
                      confirmPasswordRef.current = el
                    }}
                    register={register('confirmPassword')}
                    error={errors.confirmPassword}
                  />

                  <div className='flex flex-col gap-2'>
                    <Button
                      disabled={isSubmitting}
                      type='submit'
                      className='w-full my-0.5 bg-blue-400 hover:bg-blue-700 hover:scale-[1.02] transition-all duration-300'
                    >
                      Register
                    </Button>
                    <Button
                      disabled={isSubmitting}
                      variant='outline'
                      className='w-full border-black-500 text-black-500 hover:bg-red-500 hover:text-white hover:border-red-500 hover:shadow-lg hover:scale-[1.02] transition-all duration-300'
                    >
                      Register with Google
                    </Button>
                  </div>
                </div>
              </form>
            </CardContent>
            <CardFooter className='flex-col'>
              <p className='text-xs text-gray-300 mt-1'>
                Already have an account?{' '}
                <Link
                  to={LOGIN_ROUTE}
                  className='text-white font-semibold cursor-pointer hover:text-blue-400 transition-colors duration-200'
                >
                  Login
                </Link>
              </p>
            </CardFooter>
          </Card>
        </div>
      </section>
    </>
  )
}

export default RegisterPage
