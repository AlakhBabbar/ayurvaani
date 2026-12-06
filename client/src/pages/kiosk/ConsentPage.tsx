import { ChatCircleDotsIcon, ShieldCheckIcon, SkipForwardIcon } from '@phosphor-icons/react'
import { ConsentPoints, type ConsentPoint } from '@/components/entry/ConsentPoints'
import { ConsentSkeleton } from '@/components/entry/ConsentSkeleton'
import { InlineError } from '@/components/entry/InlineError'
import { ConsentArt } from '@/components/illustrations/ConsentArt'
import { LanguageSwitcher } from '@/components/language/LanguageSwitcher'
import { BottomBar } from '@/components/ui/BottomBar'
import { Button } from '@/components/ui/Button'
import { PageHeader } from '@/components/ui/PageHeader'
import { Screen } from '@/components/ui/Screen'
import { SpeakButton } from '@/components/ui/SpeakButton'
import { useRequestErrorText } from '@/hooks/entry/useRequestErrorText'
import { useCreateVisit } from '@/hooks/mutations/useCreateVisit'
import { useAppNavigate } from '@/hooks/useAppNavigate'
import { useReadAloud } from '@/hooks/useReadAloud'
import { useSession } from '@/hooks/useSession'
import { useT } from '@/hooks/useT'
import { paths } from '@/routes/paths'

/** Asks permission before any health question, then starts the visit. */
export default function ConsentPage() {
  const { t, ready } = useT('entry')
  const common = useT('common')
  const { patient } = useSession()
  const navigate = useAppNavigate()
  const createVisit = useCreateVisit()
  const errorText = useRequestErrorText(createVisit.error)
  const allReady = ready && common.ready

  const title = t('consent.title', { name: patient?.name ?? '' })
  const points: ConsentPoint[] = [
    { icon: ChatCircleDotsIcon, text: t('consent.pointQuestions') },
    { icon: ShieldCheckIcon, text: t('consent.pointPrivate') },
    { icon: SkipForwardIcon, text: t('consent.pointSkip'), directional: true },
  ]
  const readAloud = useReadAloud(allReady ? [title, ...points.map((point) => point.text)].join(' ') : null)

  function agree() {
    createVisit.mutate(undefined, {
      // Replace, so going back from the next screen does not land here for a visit that already exists.
      onSuccess: (visit) => navigate(paths.mode(visit.id), { replace: true }),
    })
  }

  return (
    <Screen
      header={
        <PageHeader
          onBack={() => navigate(paths.name, { direction: 'back' })}
          backLabel={common.t('action.back')}
          trailing={<LanguageSwitcher />}
        />
      }
      footer={
        <BottomBar
          primary={
            <>
              {errorText && <InlineError message={errorText} />}
              <Button size="lg" fullWidth loading={!allReady || createVisit.isPending} onClick={agree}>
                {allReady ? t('consent.agree') : null}
              </Button>
            </>
          }
          secondary={
            allReady && (
              <Button
                variant="ghost"
                size="lg"
                fullWidth
                disabled={createVisit.isPending}
                // The welcome screen clears the patient session when it opens. Clearing it here
                // would make the route guard redirect first, without the back slide.
                onClick={() => navigate(paths.welcome, { direction: 'back' })}
              >
                {t('consent.decline')}
              </Button>
            )
          }
        />
      }
    >
      {allReady ? (
        <>
          <ConsentArt className="mx-auto h-36 w-auto md:h-44" />
          <div className="mt-6 flex items-start gap-3">
            <h1 className="min-w-0 flex-1 text-2xl font-semibold text-ink md:text-3xl">{title}</h1>
            {readAloud.supported && (
              <SpeakButton
                speaking={readAloud.speaking}
                label={common.t('action.listen')}
                onClick={readAloud.speaking ? readAloud.stop : readAloud.replay}
              />
            )}
          </div>
          <ConsentPoints points={points} className="mt-6" />
        </>
      ) : (
        <ConsentSkeleton />
      )}
    </Screen>
  )
}
