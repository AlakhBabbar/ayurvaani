import { MicButton } from '@/components/ui/MicButton'
import { cx } from '@/components/ui/cx'
import { useSpeechRecognition } from '@/hooks/useSpeechRecognition'
import { useT } from '@/hooks/useT'

export interface NameVoiceProps {
  /** Called with what was heard. */
  onHeard: (text: string) => void
  /** Called just before listening starts, e.g. to stop reading aloud. */
  onStart: () => void
}

/** Mic button with a status line, so the name can be spoken. Renders nothing when the browser cannot listen. */
export function NameVoice({ onHeard, onStart }: NameVoiceProps) {
  const { t } = useT('entry')
  const common = useT('common')
  const { supported, listening, error, start, stop } = useSpeechRecognition({ onResult: onHeard })

  if (!supported) return null

  const failed = error !== null && !listening
  let status = t('name.voiceHint')
  if (listening) status = common.t('voice.listening')
  else if (error === 'not-allowed') status = common.t('voice.notSupported')
  else if (error) status = common.t('voice.notHeard')

  function toggle() {
    if (listening) {
      stop()
      return
    }
    onStart()
    start()
  }

  return (
    <div className="flex items-center gap-4 rounded-2xl border border-brand-line bg-brand-soft p-4">
      <MicButton
        listening={listening}
        label={common.t(listening ? 'action.stopListening' : 'action.speak')}
        onClick={toggle}
      />
      <p aria-live="polite" className={cx('min-w-0 flex-1 text-base', failed ? 'text-ink' : 'text-ink-soft')}>
        {status}
      </p>
    </div>
  )
}
