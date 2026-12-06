import { Navigate } from 'react-router'
import { AuthScreen } from '@/components/doctor/auth/AuthScreen'
import { SignUpForm } from '@/components/doctor/auth/SignUpForm'
import { useSession } from '@/hooks/useSession'
import { useT } from '@/hooks/useT'
import { paths } from '@/routes/paths'

/** New doctor account. Signed in already, or once the account is made, it moves on to the queue. */
export default function DoctorSignUpPage() {
  const { t } = useT('doctorAuth')
  const { doctor } = useSession()

  if (doctor) return <Navigate to={paths.doctorQueue()} replace />

  return (
    <AuthScreen
      title={t('signUp.title')}
      helper={t('signUp.helper')}
      switchText={t('signUp.hasAccount')}
      switchLabel={t('signUp.toSignIn')}
      switchTo={paths.doctorEntry}
      width="wide"
    >
      <SignUpForm />
    </AuthScreen>
  )
}
