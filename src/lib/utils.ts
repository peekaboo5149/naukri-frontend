import { getFormattedDateTime } from '@/helper/function'
import { clsx, type ClassValue } from 'clsx'
import { toast } from 'sonner'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const showToast = (
  msg: string,
  description?: string,
  callback?: () => void
) =>
  toast(msg, {
    description: description ?? getFormattedDateTime(),
    action: {
      label: 'X',
      onClick: () => {
        if (callback) callback()
      },
    },
  })
