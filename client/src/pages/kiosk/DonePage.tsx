import { useEffect } from 'react'
import { useParams } from 'react-router'
import { TokenMessage } from '@/components/finish/TokenMessage'
import { TokenSkeleton } from '@/components/finish/TokenSkeleton'
import { TokenTicket } from '@/components/finish/TokenTicket'
import { VisitLoadError } from '@/components/finish/VisitLoadError'
import { BottomBar } from '@/components/ui/BottomBar'
import { Button } from '@/components/ui/Button'
import { PageHeader } from '@/components/ui/PageHeader'
import { Screen } from '@/components/ui/Screen'
import { Skeleton } from '@/components/ui/Skeleton'
import { SpeakButton } from '@/components/ui/SpeakButton'
import { useTokenReadAloud } from '@/hooks/finish/useTokenReadAloud'
import { useVisitDetail } from '@/hooks/queries/useVisitDetail'
import { useAppNavigate } from '@/hooks/useAppNavigate'
import { useSession } from '@/hooks/useSession'
import { useT } from '@/hooks/useT'
import { paths } from '@/routes/paths'

/** The patient's queue token, printed as a slip, and what to do next. No way back from here. */
export default function DonePage() {
  const visitId = useParams().visitId ?? ''
  const { t, ready: finishReady } = useT('finish')
  const { t: c, ready: commonReady } = useT('common')
  const ready = finishReady && commonReady
  const detail = useVisitDetail(visitId, 'patient')
  const { clearPatient } = useSession()
  const navigate = useAppNavigate()

  const visit = detail.data?.visit ?? null
  const status = visit?.status
  useEffect(() => {
    if (status === 'intake') navigate(paths.review(visitId), { replace: true, direction: 'back' })
  }, [status, navigate, visitId])

  const shown = ready && visit && status !== 'intake' ? visit : null
  const voice = useTokenReadAloud(shown)

  const finish = () => {
    navigate(paths.welcome, { replace: true })
    clearPatient()
  }

  const header = (
    <PageHeader
      trailing={
        shown &&
        voice.supported && (
          <SpeakButton
            speaking={voice.speaking}
            label={c('action.listen')}
            onClick={voice.speaking ? voice.stop : voice.replay}
          />
        )
      }
    />
  )

  if (detail.error && ready) {
    return (
      <Screen header={header}>
        <VisitLoadError error={detail.error} onRetry={() => void detail.refetch()} />
      </Screen>
    )
  }

  if (!shown) {
    return (
      <Screen header={header} footer={<BottomBar primary={<Skeleton className="h-14 w-full" />} />}>
        <TokenSkeleton />
      </Screen>
    )
  }

  const needsHelp = shown.priority !== 'routine'
  return (
    <Screen
      header={header}
      footer={
        <BottomBar
          primary={
            <Button size="lg" fullWidth onClick={finish}>
              {t('done.finish')}
            </Button>
          }
        />
      }
      className="items-center gap-6 text-center"
    >
      {needsHelp && <TokenMessage priority={shown.priority} />}
      <h1 className="text-2xl font-semibold text-ink md:text-3xl">{t('done.title')}</h1>
      <TokenTicket token={shown.token ?? ''} />
      <p className="text-lg font-medium break-words text-ink">{shown.patient.name}</p>
      {!needsHelp && <TokenMessage priority={shown.priority} />}
    </Screen>
  )
}
