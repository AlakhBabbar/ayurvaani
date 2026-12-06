import { Outlet } from 'react-router'
import { SignOutIcon } from '@phosphor-icons/react'
import { BrandMark } from '@/components/illustrations/BrandMark'
import { Button } from '@/components/ui/Button'
import { useAppNavigate } from '@/hooks/useAppNavigate'
import { useSession } from '@/hooks/useSession'
import { useT } from '@/hooks/useT'
import { paths } from '@/routes/paths'

/** Frame of the doctor desk: a quiet top bar with the signed-in doctor and sign out, and a wide content area. */
export function DoctorLayout() {
  const { t } = useT('common')
  const auth = useT('doctorAuth')
  const { doctor, clearDoctor } = useSession()
  const navigate = useAppNavigate()

  function signOut() {
    clearDoctor()
    navigate(paths.doctorEntry)
  }

  return (
    <div className="min-h-dvh bg-canvas">
      <header className="border-b border-line bg-surface">
        <div className="mx-auto flex min-h-16 max-w-6xl items-center gap-3 px-4 py-2 sm:px-6">
          <BrandMark className="size-8 shrink-0" />
          <p className="min-w-0 flex-1 leading-tight">
            <span className="block font-semibold text-ink">{t('app.name')}</span>
            <span className="block text-sm text-ink-soft">{t('doctor.desk')}</span>
          </p>
          {doctor && (
            <div className="flex min-w-0 items-center gap-2">
              <span className="hidden max-w-64 truncate text-sm font-medium text-ink sm:block">{doctor.name}</span>
              <Button variant="ghost" leadingIcon={<SignOutIcon size={20} />} onClick={signOut}>
                {auth.t('shell.signOut')}
              </Button>
            </div>
          )}
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
        <Outlet />
      </main>
    </div>
  )
}
