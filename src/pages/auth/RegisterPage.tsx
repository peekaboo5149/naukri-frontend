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
import { Eye, EyeOff } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { LOGIN_ROUTE } from './path'

// TODO: Need improvement like login.tsx

const RegisterPage = () => {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  return (
    <section>
      <div className='flex justify-center items-center min-h-screen p-8'>
        <Card className='bg-transparent backdrop-blur-sm border border-white/20 w-full max-w-sm'>
          {/* Header */}
          <CardHeader className='mb-4'>
            <CardTitle className='flex justify-center text-white drop-shadow-[0_0_4px_rgba(255,255,255,0.3)]'>
              Create your account
            </CardTitle>
          </CardHeader>

          {/* Content */}
          <CardContent className='flex flex-col gap-6'>
            {/* Full Name */}
            <div className='grid gap-2'>
              <Label htmlFor='fullName' className='text-white'>
                Full Name
              </Label>
              <Input
                id='fullName'
                type='text'
                placeholder='John Doe'
                required
                className='text-white placeholder:text-gray-400'
              />
            </div>

            {/* Email */}
            <div className='grid gap-2'>
              <Label htmlFor='email' className='text-white'>
                Email
              </Label>
              <Input
                id='email'
                type='email'
                placeholder='m@example.com'
                required
                className='text-white placeholder:text-gray-400'
              />
            </div>

            {/* Password */}
            <div className='grid gap-2'>
              <Label htmlFor='password' className='text-white'>
                Password
              </Label>
              <div className='relative'>
                <Input
                  id='password'
                  type={showPassword ? 'text' : 'password'}
                  placeholder='••••••••'
                  required
                  className='pr-10 text-white placeholder:text-gray-400'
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
              </div>
            </div>

            {/* Confirm Password */}
            <div className='grid gap-2'>
              <Label htmlFor='confirmPassword' className='text-white'>
                Confirm Password
              </Label>
              <div className='relative'>
                <Input
                  id='confirmPassword'
                  type={showConfirmPassword ? 'text' : 'password'}
                  placeholder='••••••••'
                  required
                  className='pr-10 text-white placeholder:text-gray-400'
                />
                <button
                  type='button'
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className='absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white'
                >
                  {showConfirmPassword ? (
                    <EyeOff className='w-5 h-5' />
                  ) : (
                    <Eye className='w-5 h-5' />
                  )}
                </button>
              </div>
            </div>
          </CardContent>

          {/* Footer */}
          <CardFooter className='flex-col gap-2'>
            <Button
              type='submit'
              className='w-full my-0.5 bg-blue-400 hover:bg-blue-700 hover:scale-[1.02] transition-all duration-300'
            >
              Register
            </Button>
            <Button
              variant='outline'
              className='w-full border-black-500 text-black-500 hover:bg-red-500 hover:text-white hover:border-red-500 hover:shadow-lg hover:scale-[1.02] transition-all duration-300'
            >
              Register with Google
            </Button>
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
  )
}

export default RegisterPage
