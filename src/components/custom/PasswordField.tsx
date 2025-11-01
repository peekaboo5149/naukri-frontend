import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'
import { Eye, EyeOff } from 'lucide-react'
import { forwardRef, useState, type InputHTMLAttributes } from 'react'
import type { FieldError, UseFormRegisterReturn } from 'react-hook-form'
import { PASSWORD_GUIDE } from './constants'

type PasswordFieldProps = {
  id?: string
  label?: string
  showGuide?: boolean
  placeholder?: string
  error?: FieldError
  register?: UseFormRegisterReturn
  className?: string
  strength?: number
  color?: string
  labelText?: string
  value?: string
  children?: React.ReactNode
} & InputHTMLAttributes<HTMLInputElement>

export const PasswordField = forwardRef<HTMLInputElement, PasswordFieldProps>(
  (
    {
      id,
      label = 'Password',
      placeholder = '••••••••',
      showGuide = false,
      error,
      register,
      className,
      strength,
      color,
      labelText,
      value = '',
      children,
      ...rest
    },
    ref
  ) => {
    const [showPassword, setShowPassword] = useState(false)

    return (
      <div className='grid gap-1.5'>
        {label && (
          <Label htmlFor={id} className='text-white'>
            {label}
          </Label>
        )}

        <div className='relative'>
          <Input
            id={id}
            type={showPassword ? 'text' : 'password'}
            placeholder={placeholder}
            className={cn(
              'text-white placeholder:text-gray-400 focus:ring-0 pr-10',
              error
                ? 'border-red-500 focus:border-red-500'
                : 'focus:border-blue-400',
              className
            )}
            {...(register || {})}
            ref={ref}
            {...rest}
          />

          <button
            type='button'
            onClick={() => setShowPassword(!showPassword)}
            className='absolute right-3 inset-y-0 flex items-center text-gray-400 hover:text-white'
            tabIndex={-1}
          >
            {showPassword ? (
              <EyeOff className='w-5 h-5' />
            ) : (
              <Eye className='w-5 h-5' />
            )}
          </button>
        </div>

        {/* Strength meter only shows if the user has typed something */}
        {value && value.trim().length > 0 && strength !== undefined && (
          <>
            <div className='w-full h-2 bg-gray-700 rounded-full mt-2 overflow-hidden'>
              <div
                className={`h-2 transition-all duration-300 ${color}`}
                style={{ width: `${strength}%` }}
              />
            </div>

            {labelText && (
              <p className='text-gray-300 text-sm mt-1'>
                Strength: <span className='font-semibold'>{labelText}</span>
              </p>
            )}
          </>
        )}
        {showGuide && (
          <p className='text-gray-400 text-xs mt-2'>{PASSWORD_GUIDE}</p>
        )}
        {error && (
          <p className='text-red-400 text-xs mt-0.5'>{error.message}</p>
        )}

        {children && <>{children}</>}
      </div>
    )
  }
)

PasswordField.displayName = 'PasswordField'
