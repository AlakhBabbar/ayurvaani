import { MicButton } from '@/components/ui/MicButton'
import { TextArea } from '@/components/ui/TextArea'
import { TEXT_ANSWER_MAX_LENGTH } from '@/constants/app'
import { useVoiceAnswer } from '@/hooks/intake/useVoiceAnswer'
import { useT } from '@/hooks/useT'

export interface TextAnswerProps {
  text: string
  onChange: (text: string) => void
  /** Stops the question being read aloud before listening. */
  onListen: () => void
}

/** Free text, typed or spoken. Each spoken part is added to the end of what is already there. */
export function TextAnswer({ text, onChange, onListen }: TextAnswerProps) {
  const common = useT('common')
  const { t } = useT('intakeUi')
  const voice = useVoiceAnswer({
    onHeard: (heard) => {
      const joined = text.trim() ? `${text.trimEnd()} ${heard}` : heard
      onChange(joined.slice(0, TEXT_ANSWER_MAX_LENGTH))
      return true
    },
    onStart: onListen,
  })

  return (
    <div className="motion-rise flex flex-col gap-6">
      <TextArea
        label={t('text.label')}
        value={text}
        maxLength={TEXT_ANSWER_MAX_LENGTH}
        onChange={(event) => onChange(event.target.value)}
      />
      {voice.supported && (
        <div className="flex flex-col items-center gap-3 text-center">
          <MicButton
            listening={voice.listening}
            label={common.t(voice.listening ? 'action.stopListening' : 'action.speak')}
            onClick={voice.toggle}
          />
          <p className="max-w-sm text-base text-ink-soft">
            {voice.listening ? common.t('voice.listening') : t('text.speakHint')}
          </p>
          <p aria-live="polite" className="text-base text-ink-soft">
            {voice.notHeard ? common.t('voice.notHeard') : ''}
          </p>
        </div>
      )}
    </div>
  )
}
