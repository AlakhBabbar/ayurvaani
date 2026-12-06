import { useVoiceAnswer } from '@/hooks/intake/useVoiceAnswer'
import { useT } from '@/hooks/useT'
import { MicButton } from '@/components/ui/MicButton'

export interface VoiceAnswerProps {
  /** Handles what was heard. Returns false when it matched nothing. */
  onHeard: (text: string) => boolean
  /** Stops the question being read aloud before listening. */
  onStart: () => void
}

/** Small "say your answer" control for choice and number questions. Hidden where voice input is missing. */
export function VoiceAnswer({ onHeard, onStart }: VoiceAnswerProps) {
  const common = useT('common')
  const { t } = useT('intakeUi')
  const voice = useVoiceAnswer({ onHeard, onStart })
  if (!voice.supported) return null

  return (
    <div className="mt-8 flex flex-col gap-2">
      <div className="flex items-center gap-3">
        <MicButton
          listening={voice.listening}
          label={common.t(voice.listening ? 'action.stopListening' : 'action.speak')}
          onClick={voice.toggle}
          className="size-14!"
        />
        <p className="min-w-0 flex-1 text-base text-ink-soft">
          {voice.listening ? common.t('voice.listening') : t('voice.sayAnswer')}
        </p>
      </div>
      <p aria-live="polite" className="text-base text-ink-soft">
        {voice.notHeard ? common.t('voice.notHeard') : ''}
      </p>
    </div>
  )
}
