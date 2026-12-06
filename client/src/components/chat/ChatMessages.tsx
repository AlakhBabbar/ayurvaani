import { useEffect, useRef } from 'react'
import { cx } from '@/components/ui/cx'
import { SpeakButton } from '@/components/ui/SpeakButton'
import { LANGUAGES } from '@/constants/languages'
import { useT } from '@/hooks/useT'
import type { ChatMessage } from '@/types'

export interface ChatMessagesProps {
  messages: ChatMessage[]
  /** The patient's message on its way, or null. */
  pendingText: string | null
  /** False when speech is off: no listen buttons. */
  canListen: boolean
  /** Id of the message being read aloud now, or null. */
  speakingId: string | null
  onListen: (message: ChatMessage) => void
}

const bubble = 'max-w-[85%] whitespace-pre-line rounded-card px-4 py-3 text-lg leading-normal'

/** The conversation, oldest first, kept scrolled to the newest message. */
export function ChatMessages({ messages, pendingText, canListen, speakingId, onListen }: ChatMessagesProps) {
  const { t } = useT('chat')
  const common = useT('common')
  const endRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    endRef.current?.scrollIntoView({ block: 'end', behavior: still ? 'auto' : 'smooth' })
  }, [messages.length, pendingText])

  return (
    <div role="log" aria-live="polite" className="flex flex-col gap-3">
      {messages.map((message) => {
        const fromPatient = message.role === 'patient'
        const script = LANGUAGES.find((language) => language.code === message.language)
        return (
          <div key={message.id} className={cx('motion-rise flex items-end gap-2', fromPatient && 'flex-row-reverse')}>
            <p
              lang={script?.tag}
              dir={script?.dir}
              className={cx(
                bubble,
                fromPatient ? 'bg-brand-soft text-ink' : 'border border-line bg-surface text-ink',
              )}
            >
              <span className="sr-only">{t(fromPatient ? 'message.you' : 'message.assistant')}: </span>
              {message.text}
            </p>
            {!fromPatient && canListen && (
              <SpeakButton
                speaking={speakingId === message.id}
                label={common.t('action.listen')}
                onClick={() => onListen(message)}
              />
            )}
          </div>
        )
      })}
      {pendingText && (
        <div className="motion-rise flex flex-col items-end gap-1">
          <p className={cx(bubble, 'bg-brand-soft text-ink opacity-70')}>{pendingText}</p>
          <p className="text-sm text-ink-soft">{t('message.sending')}</p>
        </div>
      )}
      <div ref={endRef} />
    </div>
  )
}
