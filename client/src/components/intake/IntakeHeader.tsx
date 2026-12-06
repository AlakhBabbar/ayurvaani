import { SpeakerHighIcon, SpeakerSlashIcon } from '@phosphor-icons/react'
import { LanguageSwitcher } from '@/components/language/LanguageSwitcher'
import { IconButton } from '@/components/ui/IconButton'
import { PageHeader } from '@/components/ui/PageHeader'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { useT } from '@/hooks/useT'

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
  const back = onBack ? { onBack, backLabel: common.t('action.back') } : {}
  return <PageHeader {...back} trailing={trailing} progress={progress} />
}
