import { useParams } from 'react-router'
import { SpeakerHighIcon, SpeakerSlashIcon } from '@phosphor-icons/react'
import { LanguageSwitcher } from '@/components/language/LanguageSwitcher'
import { IconButton } from '@/components/ui/IconButton'
import { PageHeader } from '@/components/ui/PageHeader'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { useAppNavigate } from '@/hooks/useAppNavigate'
import { useT } from '@/hooks/useT'
import { paths } from '@/routes/paths'

export interface IntakeHeaderProps {
  /** Null hides the back button (first question). */
  onBack: (() => void) | null
  position: number
  total: number
  /** False when the device cannot speak: the sound button is hidden. */
  soundSupported: boolean
  muted: boolean
  onToggleMuted: () => void
}

/** Back, progress through the questions, sound on or off, and the language switch. */
export function IntakeHeader({ onBack, position, total, soundSupported, muted, onToggleMuted }: IntakeHeaderProps) {
  const common = useT('common')
  const { t } = useT('intakeUi')
  const navigate = useAppNavigate()
  const { visitId } = useParams<{ visitId: string }>()
  const trailing = (
    <>
      {soundSupported && (
        <IconButton
          label={common.t(muted ? 'voice.soundOn' : 'voice.soundOff')}
          icon={
            muted ? (
              <SpeakerSlashIcon size={24} className="rtl:-scale-x-100" />
            ) : (
              <SpeakerHighIcon size={24} className="rtl:-scale-x-100" />
            )
          }
          onClick={onToggleMuted}
        />
      )}
      <LanguageSwitcher />
    </>
  )
  const progress = (
    <ProgressBar value={position / total} label={t('progress.label', { current: position, total })} />
  )
  const handleBack =
    onBack ?? (() => navigate(visitId ? paths.mode(visitId) : paths.name, { direction: 'back' }))
  return <PageHeader onBack={handleBack} backLabel={common.t('action.back')} trailing={trailing} progress={progress} />
}
