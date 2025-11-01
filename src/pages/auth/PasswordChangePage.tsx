import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { showToast } from '@/lib/utils'
import { useState } from 'react'

const PasswordChangePage = () => {
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  // compute password strength (0–100)
  const calculateStrength = (password: string): number => {
    let score = 0
    if (password.length >= 6) score += 20
    if (password.length >= 10) score += 20
    if (/[A-Z]/.test(password)) score += 20
    if (/[0-9]/.test(password)) score += 20
    if (/[^A-Za-z0-9]/.test(password)) score += 20
    return Math.min(score, 100)
  }

  const strength = calculateStrength(newPassword)
  const isValid = strength >= 60 && newPassword === confirmPassword

  const handleSubmit = async () => {
    if (!isValid) return
    setIsSubmitting(true)

    try {
      console.log('Changing password...')
      await new Promise((res) => setTimeout(res, 1500)) // mock API delay

      showToast('✅ Password changed successfully')
      setNewPassword('')
      setConfirmPassword('')
    } catch {
      showToast('⚠️ Something went wrong', 'Please try again later.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const getStrengthColor = () => {
    if (strength <= 20) return 'bg-red-500'
    if (strength <= 40) return 'bg-orange-500'
    if (strength <= 60) return 'bg-yellow-500'
    if (strength <= 80) return 'bg-blue-500'
    return 'bg-green-500'
  }

  const getStrengthLabel = () => {
    if (strength <= 20) return 'Very Weak'
    if (strength <= 40) return 'Weak'
    if (strength <= 60) return 'Fair'
    if (strength <= 80) return 'Strong'
    return 'Very Strong'
  }

  return (
    <section className='flex justify-center items-center min-h-screen p-8'>
      <Card className='bg-transparent backdrop-blur-sm border border-white/20 w-full max-w-sm text-center'>
        <CardHeader>
          <CardTitle className='text-white drop-shadow-[0_0_6px_rgba(255,255,255,0.3)]'>
            Change Password
          </CardTitle>
          <CardDescription className='text-gray-300 mt-2'>
            Enter your new password below
          </CardDescription>
        </CardHeader>

        <CardContent className='flex flex-col gap-4'>
          <div className='text-left'>
            <input
              type='password'
              placeholder='New password'
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              disabled={isSubmitting}
              className='w-full p-2 rounded-md bg-transparent border border-white/30 text-white focus:border-blue-400 focus:outline-none'
            />

            {newPassword && (
              <>
                <div className='w-full h-2 bg-gray-700 rounded-full mt-2 overflow-hidden'>
                  <div
                    className={`h-2 transition-all duration-300 ${getStrengthColor()}`}
                    style={{ width: `${strength}%` }}
                  />
                </div>
                <p className='text-gray-300 text-sm mt-1'>
                  Strength:{' '}
                  <span className='font-semibold'>{getStrengthLabel()}</span>
                </p>
              </>
            )}

            <p className='text-gray-400 text-xs mt-2'>
              Password should be at least 6 characters long, contain uppercase
              letters, numbers, and symbols for better security.
            </p>
          </div>

          <input
            type='password'
            placeholder='Confirm password'
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            disabled={isSubmitting}
            className='w-full p-2 rounded-md bg-transparent border border-white/30 text-white focus:border-blue-400 focus:outline-none'
          />
        </CardContent>

        <CardFooter className='flex justify-center mt-4'>
          <Button
            onClick={handleSubmit}
            disabled={!isValid || isSubmitting}
            className='w-full bg-blue-500 hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed'
          >
            {isSubmitting ? 'Saving...' : 'Save Password'}
          </Button>
        </CardFooter>
      </Card>
    </section>
  )
}

export default PasswordChangePage
