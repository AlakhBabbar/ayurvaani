import { useParams } from 'react-router'
import { ModeTile } from '@/components/chat/ModeTile'
import { StepsArt } from '@/components/illustrations/StepsArt'
import { TalkArt } from '@/components/illustrations/TalkArt'
import { LanguageSwitcher } from '@/components/language/LanguageSwitcher'
import { PageHeader } from '@/components/ui/PageHeader'
import { Screen } from '@/components/ui/Screen'
import { Skeleton } from '@/components/ui/Skeleton'
import { SpeakButton } from '@/components/ui/SpeakButton'
import { useAppNavigate } from '@/hooks/useAppNavigate'
import { useReadAloud } from '@/hooks/useReadAloud'
import { useT } from '@/hooks/useT'
import { paths } from '@/routes/paths'

/** Right after consent: answer by tapping through the questions, or by talking or typing. */
export default function ModePage() {
  const visitId = useParams().visitId ?? ''
  const { t, ready } = useT('chat')
  const common = useT('common')
  const navigate = useAppNavigate()
  const allReady = ready && common.ready

  const speech = [
    t('mode.title'),
    `${t('mode.steps.title')}. ${t('mode.steps.line')}`,
    `${t('mode.talk.title')}. ${t('mode.talk.line')}`,
  ].join(' ')
  const readAloud = useReadAloud(allReady ? speech : null)

  return (
    <Screen
      header={
        <PageHeader
          onBack={() => navigate(paths.consent, { direction: 'back' })}
          backLabel={common.t('action.back')}
          trailing={<LanguageSwitcher />}
        />
      }
    >
      {allReady ? (
        <>
          <div className="flex items-start gap-3">
            <h1 className="min-w-0 flex-1 text-2xl font-semibold text-ink md:text-3xl">{t('mode.title')}</h1>
            {readAloud.supported && (
              <SpeakButton
                speaking={readAloud.speaking}
                label={common.t('action.listen')}
                onClick={readAloud.speaking ? readAloud.stop : readAloud.replay}
              />
            )}
          </div>
          <div className="motion-stagger mt-8 flex flex-col gap-4">
            <ModeTile
              art={<StepsArt className="h-auto w-full" />}
              title={t('mode.steps.title')}
              line={t('mode.steps.line')}
              onSelect={() => navigate(paths.intake(visitId))}
            />
            <ModeTile
              art={<TalkArt className="h-auto w-full" />}
              title={t('mode.talk.title')}
              line={t('mode.talk.line')}
              onSelect={() => navigate(paths.talk(visitId))}
            />
          </div>
        </>
      ) : (
        <div aria-busy className="flex flex-col gap-4">
          <Skeleton className="h-9 w-4/5" />
          <Skeleton className="mt-4 h-32 w-full rounded-card" />
          <Skeleton className="h-32 w-full rounded-card" />
        </div>
      )}
    </Screen>
  )
}
