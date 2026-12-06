import { cx } from '@/components/ui/cx'
import { useT } from '@/hooks/useT'

export interface VisitNotesTextProps {
  notes: string
  className?: string
}

/** Another doctor's notes, shown as plain text. */
export function VisitNotesText({ notes, className }: VisitNotesTextProps) {
  const { t } = useT('doctorVisit')
  return (
    <div className={cx('flex flex-col gap-1.5', className)}>
      <h2 className="text-base font-semibold text-ink-soft">{t('notes.label')}</h2>
      <p className="whitespace-pre-line break-words text-base text-ink">{notes}</p>
    </div>
  )
}
