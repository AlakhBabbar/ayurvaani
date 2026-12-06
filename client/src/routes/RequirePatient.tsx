import { Navigate, Outlet } from 'react-router'
import { useSession } from '@/hooks/useSession'
import { paths } from '@/routes/paths'

/** Renders its child routes only when a patient session exists; otherwise sends the visitor to the start. */
export function RequirePatient() {
  const { patient } = useSession()
  return patient ? <Outlet /> : <Navigate to={paths.welcome} replace />
}
