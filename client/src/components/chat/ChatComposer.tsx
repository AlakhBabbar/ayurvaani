import { useId, type KeyboardEvent } from 'react'
import { PaperPlaneRightIcon } from '@phosphor-icons/react'
import { InlineError } from '@/components/entry/InlineError'
import { IconButton } from '@/components/ui/IconButton'
import { MicButton } from '@/components/ui/MicButton'
import { fieldControlClasses } from '@/components/ui/fieldStyles'
import { CHAT_MESSAGE_MAX_LENGTH } from '@/constants/app'
import { useT } from '@/hooks/useT'
import type { SpeechRecognitionFailure } from '@/hooks/useSpeechRecognition'

/** The character counter shows once this few characters are left. */
const COUNTER_FROM = 100

/** What the microphone is doing, as the composer shows it. */
export interface ComposerMic {
  supported: boolean
  listening: boolean
  transcribing: boolean
  secondsLeft: number | null
  error: SpeechRecognitionFailure | null
}

export interface ChatComposerProps {
  draft: string
  onDraft: (text: string) => void
  onSend: () => void
  mic: ComposerMic
  onMic: () => void
  /** A message is on its way or speech is being written down: nothing can be sent. */
  busy: boolean
  /** Why the last send failed, already in words; or null. */
  sendError: string | null
}

/** Text box, send button and microphone, with one status line above them. */
export function ChatComposer({ draft, onDraft, onSend, mic, onMic, busy, sendError }: ChatComposerProps) {
  const { t } = useT('chat')
  const common = useT('common')
  const inputId = useId()
  const left = CHAT_MESSAGE_MAX_LENGTH - draft.length
  const canSend = draft.trim() !== '' && !busy && !mic.listening

  let status = mic.supported ? t('voice.hint') : ''
  if (mic.listening) {
    status = mic.secondsLeft === null ? t('voice.listening') : t('voice.secondsLeft', { seconds: mic.secondsLeft })
  } else if (mic.transcribing) status = t('voice.working')
  else if (busy) status = t('voice.thinking')
  else if (mic.error === 'not-allowed') status = t('voice.notAllowed')
  else if (mic.error === 'no-speech') status = common.t('voice.notHeard')
  else if (mic.error === 'failed') status = t('voice.failed')

  const onKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    // Enter sends, Shift+Enter starts a new line; never in the middle of composing a word.
    if (event.key !== 'Enter' || event.shiftKey || event.nativeEvent.isComposing) return
    event.preventDefault()
    if (canSend) onSend()
  }

  return (
    <div className="flex flex-col gap-2">
      {sendError ? (
        <InlineError message={sendError} />
      ) : (
        <p aria-live="polite" className="min-h-6 text-base text-ink-soft tabular">
          {status}
        </p>
      )}
      <div className="flex items-end gap-2">
        {mic.supported && (
          <MicButton
            listening={mic.listening}
            label={common.t(mic.listening ? 'action.stopListening' : 'action.speak')}
            onClick={onMic}
            disabled={busy}
          />
        )}
        <label htmlFor={inputId} className="sr-only">
          {t('composer.label')}
        </label>
        <textarea
          id={inputId}
          rows={2}
          value={draft}
          maxLength={CHAT_MESSAGE_MAX_LENGTH}
          placeholder={t('composer.placeholder')}
          disabled={busy || mic.listening}
          onChange={(event) => onDraft(event.target.value)}
          onKeyDown={onKeyDown}
          aria-describedby={left <= COUNTER_FROM ? `${inputId}-left` : undefined}
          className={fieldControlClasses('min-h-18 min-w-0 flex-1 resize-none')}
        />
        <IconButton
          variant="primary"
          label={t('action.send')}
          icon={<PaperPlaneRightIcon size={24} weight="fill" className="rtl:-scale-x-100" />}
          onClick={onSend}
          disabled={!canSend}
          className="size-14"
        />
      </div>
      {left <= COUNTER_FROM && (
        <p id={`${inputId}-left`} className="text-end text-sm text-ink-soft tabular">
          {t('composer.left', { count: left })}
        </p>
      )}
    </div>
  )
}
