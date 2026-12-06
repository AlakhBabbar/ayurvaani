import { Navigate, Outlet } from 'react-router'
import { useSession } from '@/hooks/useSession'
import { paths } from '@/routes/paths'

/** Renders its child routes only when a doctor session exists; otherwise sends them to the doctor's sign-in. */
export function RequireDoctor() {
  const { doctor } = useSession()
  return doctor ? <Outlet /> : <Navigate to={paths.doctorEntry} replace />
}
