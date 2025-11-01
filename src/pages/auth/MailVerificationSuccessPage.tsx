import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { CheckCircle2 } from 'lucide-react'

const MailVerificationSuccessPage = () => {
  return (
    <section className='flex justify-center items-center min-h-screen p-8'>
      <Card className='bg-transparent backdrop-blur-sm border border-white/20 w-full max-w-sm text-center'>
        <CardHeader>
          <CardTitle className='flex justify-center items-center gap-2 text-white drop-shadow-[0_0_6px_rgba(255,255,255,0.3)]'>
            <CheckCircle2 className='text-green-400 w-6 h-6' />
            Email Verified
          </CardTitle>
          <CardDescription className='text-gray-300 mt-2'>
            Your email has been successfully verified!
          </CardDescription>
        </CardHeader>

        <CardContent>
          <p className='text-gray-400'>
            You can now safely close this window or return to the login page to
            continue.
          </p>
        </CardContent>
      </Card>
    </section>
  )
}

export default MailVerificationSuccessPage
