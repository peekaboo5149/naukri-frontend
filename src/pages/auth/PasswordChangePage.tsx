import { PasswordField } from '@/components/custom/PasswordField'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { usePasswordValidation } from '@/hooks/usePasswordValidation'
import { showToast } from '@/lib/utils'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

const schema = z
  .object({
    newPassword: z.string().min(1, 'Required'),
    confirmPassword: z.string().min(1, 'Required'),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  })

type FormData = z.infer<typeof schema>

const PasswordChangePage = () => {
  const {
    handleSubmit,
    watch,
    formState: { isSubmitting, isValid },
    reset,
    setValue,
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    mode: 'onChange',
    defaultValues: { newPassword: '', confirmPassword: '' },
  })

  const newPassword = watch('newPassword') || ''
  const confirmPassword = watch('confirmPassword') || ''

  const { strength, label, color } = usePasswordValidation(
    newPassword,
    confirmPassword
  )

  const onSubmit = async () => {
    if (!isValid) return
    try {
      await new Promise((res) => setTimeout(res, 1500)) // mock delay
      showToast('✅ Password changed successfully')
      reset()
    } catch {
      showToast('⚠️ Something went wrong', 'Please try again later.')
    }
  }

  return (
    <>
      <section className='flex justify-center items-center min-h-screen p-8'>
        <Card className='bg-transparent backdrop-blur-sm border border-white/20 w-full max-w-sm'>
          <CardHeader className='text-center'>
            <CardTitle className='text-white drop-shadow-[0_0_6px_rgba(255,255,255,0.3)]'>
              Change Password
            </CardTitle>
            <CardDescription className='text-gray-300 mt-2'>
              Enter your new password below
            </CardDescription>
          </CardHeader>

          <CardContent className='flex flex-col gap-4 text-left'>
            {/* ✅ Controlled New Password Field */}
            <PasswordField
              id='newPassword'
              label='New Password'
              showGuide
              value={newPassword}
              onChange={(e) =>
                setValue('newPassword', e.target.value, {
                  shouldValidate: true,
                })
              }
              disabled={isSubmitting}
              strength={strength}
              labelText={label}
              color={color}
            />

            {/* ✅ Controlled Confirm Password Field */}
            <PasswordField
              id='confirmPassword'
              label='Confirm Password'
              value={confirmPassword}
              onChange={(e) =>
                setValue('confirmPassword', e.target.value, {
                  shouldValidate: true,
                })
              }
              disabled={isSubmitting}
            />
          </CardContent>

          <CardFooter className='flex justify-center mt-4'>
            <Button
              onClick={handleSubmit(onSubmit)}
              disabled={!isValid || isSubmitting}
              className='w-full bg-blue-500 hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed'
            >
              {isSubmitting ? 'Saving...' : 'Save Password'}
            </Button>
          </CardFooter>
        </Card>
      </section>
    </>
  )
}

export default PasswordChangePage
