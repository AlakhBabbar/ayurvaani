import { isRouteErrorResponse, useRouteError } from 'react-router'
import { ErrorState } from '@/components/ui/ErrorState'
import { useT } from '@/hooks/useT'
import { isNetworkError } from '@/services/api'
import { paths } from '@/routes/paths'

/** Shown when a screen fails to load or crashes. Reloads the app at the start screen. */
export default function RouteErrorPage() {
  const error = useRouteError()
  const { t, ready } = useT('common')
  if (!ready) return <main className="min-h-dvh" aria-busy="true" />

  const notFound = isRouteErrorResponse(error) && error.status === 404
  const offline = isNetworkError(error) || !navigator.onLine
  const title = notFound ? t('error.notFound') : offline ? t('error.offline') : t('error.generic')

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-xl flex-col justify-center px-5">
      <ErrorState
        title={title}
        actionLabel={t('error.goHome')}
        // A full reload, not router navigation: the router may be what broke, or a chunk failed to load.
        onAction={() => window.location.assign(paths.welcome)}
      />
    </main>
  )
}
