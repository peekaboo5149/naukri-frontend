// src/hooks/usePasswordValidation.ts
import { useMemo } from 'react'

export const usePasswordValidation = (
  password: string,
  confirmPassword?: string
) => {
  const calculateStrength = (pwd: string): number => {
    let score = 0
    if (pwd.length >= 6) score += 20
    if (pwd.length >= 10) score += 20
    if (/[A-Z]/.test(pwd)) score += 20
    if (/[0-9]/.test(pwd)) score += 20
    if (/[^A-Za-z0-9]/.test(pwd)) score += 20
    return Math.min(score, 100)
  }

  const strength = useMemo(() => calculateStrength(password), [password])
  const isMatch = password === confirmPassword
  const isStrongEnough = strength >= 60 && isMatch

  const getStrengthLabel = (): string => {
    if (strength <= 20) return 'Very Weak'
    if (strength <= 40) return 'Weak'
    if (strength <= 60) return 'Fair'
    if (strength <= 80) return 'Strong'
    return 'Very Strong'
  }

  const getStrengthColor = (): string => {
    if (strength <= 20) return 'bg-red-500'
    if (strength <= 40) return 'bg-orange-500'
    if (strength <= 60) return 'bg-yellow-500'
    if (strength <= 80) return 'bg-blue-500'
    return 'bg-green-500'
  }

  return {
    strength,
    isMatch,
    isStrongEnough,
    label: getStrengthLabel(),
    color: getStrengthColor(),
  }
}
