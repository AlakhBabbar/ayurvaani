import { ErrorState } from '@/components/ui/ErrorState'
import { useAppNavigate } from '@/hooks/useAppNavigate'
import { useT } from '@/hooks/useT'
import { paths } from '@/routes/paths'

/** Shown for any address the app does not know. */
export default function NotFoundPage() {
  const { t, ready } = useT('common')
  const navigate = useAppNavigate()
  if (!ready) return <main className="min-h-dvh" aria-busy="true" />
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-xl flex-col justify-center px-5">
      <ErrorState
        title={t('error.notFound')}
        actionLabel={t('error.goHome')}
        onAction={() => navigate(paths.welcome, { direction: 'back', replace: true })}
      />
    </main>
  )
}
