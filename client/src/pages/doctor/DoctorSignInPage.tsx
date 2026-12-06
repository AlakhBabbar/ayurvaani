import { Navigate } from 'react-router'
import { AuthScreen } from '@/components/doctor/auth/AuthScreen'
import { SignInForm } from '@/components/doctor/auth/SignInForm'
import { useSession } from '@/hooks/useSession'
import { useT } from '@/hooks/useT'
import { paths } from '@/routes/paths'

/** The doctor's sign-in. With a doctor session (already there, or just made by the form) it moves on to the queue. */
export default function DoctorSignInPage() {
  const { t } = useT('doctorAuth')
  const { doctor } = useSession()

  if (doctor) return <Navigate to={paths.doctorQueue()} replace />

  return (
    <AuthScreen
      title={t('signIn.title')}
      helper={t('signIn.helper')}
      switchText={t('signIn.noAccount')}
      switchLabel={t('signIn.toSignUp')}
      switchTo={paths.doctorSignUp}
      width="narrow"
    >
      <SignInForm />
    </AuthScreen>
  )
}
