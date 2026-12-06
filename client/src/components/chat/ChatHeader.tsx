import { SpeakerHighIcon, SpeakerSlashIcon } from '@phosphor-icons/react'
import { LanguageSwitcher } from '@/components/language/LanguageSwitcher'
import { IconButton } from '@/components/ui/IconButton'
import { PageHeader } from '@/components/ui/PageHeader'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { useT } from '@/hooks/useT'
import type { ChatProgress } from '@/types'

export interface ChatHeaderProps {
  onBack: () => void
  /** Null while the conversation is loading. */
  progress: ChatProgress | null
  /** False when speech is off: the sound button is hidden. */
  soundSupported: boolean
  muted: boolean
  onToggleMuted: () => void
}

/** Back, how many questions are answered, sound on or off, and the language switch. */
export function ChatHeader({ onBack, progress, soundSupported, muted, onToggleMuted }: ChatHeaderProps) {
  const { t } = useT('chat')
  const common = useT('common')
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
  const label = progress ? t('progress.answered', { answered: progress.answered, total: progress.total }) : ''
  const bar = progress && progress.total > 0 && (
    <div className="flex flex-col gap-1">
      <p aria-hidden className="text-sm text-ink-soft tabular">
        {label}
      </p>
      <ProgressBar value={progress.answered / progress.total} label={label} />
    </div>
  )
  return (
    <PageHeader
      onBack={onBack}
      backLabel={common.t('action.back')}
      title={t('talk.header')}
      trailing={trailing}
      progress={bar || undefined}
    />
  )
}
