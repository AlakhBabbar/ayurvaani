import { useEffect, useId } from 'react'
import { WelcomeArt } from '@/components/illustrations/WelcomeArt'
import { LanguageList } from '@/components/language/LanguageList'
import { BottomBar } from '@/components/ui/BottomBar'
import { Button } from '@/components/ui/Button'
import { PageHeader } from '@/components/ui/PageHeader'
import { Screen } from '@/components/ui/Screen'
import { Skeleton } from '@/components/ui/Skeleton'
import { useAppNavigate } from '@/hooks/useAppNavigate'
import { useLanguage } from '@/hooks/useLanguage'
import { useSession } from '@/hooks/useSession'
import { useT } from '@/hooks/useT'
import { paths } from '@/routes/paths'

/** First screen: pick a language. Each language is written in its own script, so people recognise theirs. */
export default function WelcomePage() {
  const { t, ready } = useT('entry')
  const common = useT('common')
  const { language, setLanguage } = useLanguage()
  const { clearPatient } = useSession()
  const navigate = useAppNavigate()
  const titleId = useId()
  const allReady = ready && common.ready

  // The kiosk is shared: forget whoever used it before.
  useEffect(() => {
    clearPatient()
  }, [clearPatient])

  return (
    <Screen
      header={
        <PageHeader
          onBack={() => navigate(paths.welcome, { direction: 'back' })}
          backLabel={common.t('action.back')}
        />
      }
      footer={
        <BottomBar
          primary={
            <Button size="lg" fullWidth loading={!allReady} onClick={() => navigate(paths.console)}>
              {allReady ? common.t('action.continue') : null}
            </Button>
          }
        />
      }
    >
      <WelcomeArt className="mx-auto h-36 w-auto md:h-52" />
      {allReady ? (
        <h1 id={titleId} className="mt-4 text-center text-2xl font-semibold text-ink md:text-3xl">
          {t('welcome.title')}
        </h1>
      ) : (
        <Skeleton className="mx-auto mt-4 h-8 w-56" />
      )}
      <LanguageList value={language} onSelect={setLanguage} labelledBy={titleId} className="mt-6" />
    </Screen>
  )
}
