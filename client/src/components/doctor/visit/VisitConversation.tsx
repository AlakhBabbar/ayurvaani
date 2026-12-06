import { CaretRightIcon } from '@phosphor-icons/react'
import { cx } from '@/components/ui/cx'
import { useT } from '@/hooks/useT'
import type { ChatTranscript } from '@/types'
import { formatTime } from '@/utils/datetime'

export interface VisitConversationProps {
  chat: ChatTranscript
  className?: string
}

/** The talk-or-type conversation: the assistant's short notes, and the full English exchange folded away. */
export function VisitConversation({ chat, className }: VisitConversationProps) {
  const { t } = useT('doctorVisit')

  return (
    <section className={cx('flex flex-col gap-6 border-t border-line pt-8', className)}>
      <h2 className="text-lg font-semibold text-ink">{t('chat.heading')}</h2>
      {chat.notes.length > 0 && (
        <div className="flex flex-col gap-1.5">
          <h3 className="text-base font-semibold text-ink-soft">{t('chat.notes')}</h3>
          <ul className="flex max-w-[70ch] list-disc flex-col gap-1 ps-5 text-base text-ink marker:text-ink-faint">
            {chat.notes.map((note, index) => (
              <li key={index}>{note}</li>
            ))}
          </ul>
        </div>
      )}
      {chat.messages.length > 0 && (
        <details className="group">
          <summary className="inline-flex min-h-12 list-none items-center gap-2 rounded-control text-base font-medium text-brand-strong hover:text-brand [&::-webkit-details-marker]:hidden">
            <CaretRightIcon size={20} aria-hidden className="transition-transform group-open:rotate-90 rtl:-scale-x-100" />
            {t('chat.show', { count: chat.messages.length })}
          </summary>
          <ol className="mt-3 flex max-w-[70ch] flex-col divide-y divide-line">
            {chat.messages.map((message) => (
              <li key={message.id} className="flex flex-col gap-0.5 py-3">
                <p className="flex items-center gap-2 text-sm text-ink-soft">
                  <span className="font-semibold text-ink">{t(`chat.${message.role}`)}</span>
                  <span aria-hidden className="size-1 rounded-full bg-line-strong" />
                  <span className="tabular">{formatTime(message.at)}</span>
                </p>
                <p className="whitespace-pre-line break-words text-base text-ink">{message.english}</p>
              </li>
            ))}
          </ol>
        </details>
      )}
    </section>
  )
}
