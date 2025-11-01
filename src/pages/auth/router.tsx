import type { PathType } from '@/lib/types'
import {
  ForgotPasswordPage,
  LoginPage,
  MailVerificationSuccessPage,
  PasswordChangePage,
  RegisterPage,
  VerifyOtpPage,
} from '.'
import {
  FORGOT_PASSWORD_ROUTE,
  LOGIN_ROUTE,
  MAIL_VERIFICATION_SUCCESS_ROUTE,
  PASSWORD_CHANGE_ROUTE,
  REGISTER_ROUTE,
  VERIFY_OTP_ROUTE,
} from './path'

export const routes: PathType[] = [
  {
    path: LOGIN_ROUTE,
    element: <LoginPage />,
  },
  {
    path: REGISTER_ROUTE,
    element: <RegisterPage />,
  },
  {
    path: FORGOT_PASSWORD_ROUTE,
    element: <ForgotPasswordPage />,
  },
  {
    path: VERIFY_OTP_ROUTE,
    element: <VerifyOtpPage />,
  },
  {
    path: PASSWORD_CHANGE_ROUTE,
    element: <PasswordChangePage />,
  },
  {
    path: MAIL_VERIFICATION_SUCCESS_ROUTE,
    element: <MailVerificationSuccessPage />,
  },
]
