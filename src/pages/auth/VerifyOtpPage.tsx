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
import { useMemo, useRef, useState } from 'react'

const VerifyOtpPage = () => {
  const [otp, setOtp] = useState<string[]>(Array(6).fill(''))
  const [isVerifying, setIsVerifying] = useState(false)
  const inputsRef = useRef<(HTMLInputElement | null)[]>([])

  const isComplete = useMemo(() => otp.every((v) => v !== ''), [otp])

  const handleChange = (value: string, index: number) => {
    if (/^[0-9]?$/.test(value)) {
      const newOtp = [...otp]
      newOtp[index] = value
      setOtp(newOtp)

      // move to next input
      if (value && index < 5) {
        inputsRef.current[index + 1]?.focus()
      }
    }
  }

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    index: number
  ) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputsRef.current[index - 1]?.focus()
    }
  }

  const handleSubmit = async () => {
    if (!isComplete) return

    const code = otp.join('')
    setIsVerifying(true)

    try {
      console.log('Verifying OTP:', code)

      // mock http call
      await new Promise((res) => setTimeout(res, 1500))

      const mockResponse = { code: 200, message: 'OTP verified successfully' }

      if (mockResponse.code === 200) {
        console.log('✅', mockResponse.message)
        setOtp(Array(6).fill('')) // clear
        showToast('Ok')
      } else {
        console.error('❌ Verification failed')
      }
    } catch (err) {
      console.error('⚠️ Error verifying OTP', err)
    } finally {
      setIsVerifying(false)
    }
  }

  return (
    <section className='flex justify-center items-center min-h-screen p-8'>
      <Card className='bg-transparent backdrop-blur-sm border border-white/20 w-full max-w-sm text-center'>
        <CardHeader>
          <CardTitle className='text-white drop-shadow-[0_0_6px_rgba(255,255,255,0.3)]'>
            Verify OTP
          </CardTitle>
          <CardDescription className='text-gray-300 mt-2'>
            Enter the 6-digit code sent to your email
          </CardDescription>
        </CardHeader>

        <CardContent>
          <div className='flex justify-between gap-2'>
            {otp.map((digit, i) => (
              <input
                key={i}
                ref={(el) => {
                  inputsRef.current[i] = el
                }}
                type='text'
                inputMode='numeric'
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(e.target.value, i)}
                onKeyDown={(e) => handleKeyDown(e, i)}
                disabled={isVerifying}
                className='w-10 h-10 text-center text-white text-lg bg-transparent border border-white/30 rounded-md focus:border-blue-400 focus:outline-none disabled:opacity-50'
              />
            ))}
          </div>
        </CardContent>

        <CardFooter className='flex justify-center mt-4'>
          <Button
            onClick={handleSubmit}
            disabled={!isComplete || isVerifying}
            className='w-full bg-blue-500 hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed'
          >
            {isVerifying ? 'Verifying...' : 'Verify'}
          </Button>
        </CardFooter>
      </Card>
    </section>
  )
}

export default VerifyOtpPage
