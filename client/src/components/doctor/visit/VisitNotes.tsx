import { CheckIcon, FloppyDiskIcon, WarningCircleIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/Button'
import { TextArea } from '@/components/ui/TextArea'
import { cx } from '@/components/ui/cx'
import { DOCTOR_NOTES_MAX_LENGTH } from '@/constants/app'
import type { VisitNotesDraft } from '@/hooks/doctor/useVisitNotes'
import { useT } from '@/hooks/useT'

export interface VisitNotesProps {
  notes: VisitNotesDraft
  /** Another change to the visit is running, so saving waits. */
  disabled: boolean
  className?: string
}

/** The doctor's own notes for this visit, saved with an explicit button. */
export function VisitNotes({ notes, disabled, className }: VisitNotesProps) {
  const { t } = useT('doctorVisit')

  return (
    <div className={cx('flex flex-col gap-3', className)}>
      <TextArea
        label={t('notes.label')}
        value={notes.draft}
        maxLength={DOCTOR_NOTES_MAX_LENGTH}
        rows={6}
        onChange={(event) => notes.change(event.target.value)}
      />
      <div className="flex flex-wrap items-center gap-3">
        <Button
          variant="secondary"
          leadingIcon={<FloppyDiskIcon size={20} />}
          loading={notes.saving}
          disabled={!notes.dirty || disabled}
          onClick={notes.save}
        >
          {t('notes.save')}
        </Button>
        <p aria-live="polite" className="text-sm text-ink-soft">
          {notes.justSaved && !notes.dirty && (
            <span className="motion-rise inline-flex items-center gap-1.5">
              <CheckIcon size={16} aria-hidden className="text-brand" />
              {t('notes.saved')}
            </span>
          )}
        </p>
      </div>
      {notes.error && (
        <p role="alert" className="flex items-start gap-2 text-sm text-danger">
          <WarningCircleIcon size={20} aria-hidden className="shrink-0" />
          <span>{notes.error}</span>
        </p>
      )}
    </div>
  )
}
