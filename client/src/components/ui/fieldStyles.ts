import { cx } from './cx'

/** Shared look of text inputs. Text is 18px, so iOS does not zoom on focus. */
export function fieldControlClasses(className?: string): string {
  return cx(
    'w-full rounded-control border border-line-strong bg-surface px-4 py-3 text-lg leading-normal text-ink',
    'hover:border-ink-faint aria-invalid:border-danger',
    'disabled:bg-sunken disabled:text-ink-soft',
    className,
  )
}

/** Ids for the hint and error lines of a field, and the `aria-describedby` value that joins them. */
export function fieldDescriptionIds(
  id: string,
  hint: string | undefined,
  error: string | undefined,
  extra: string | undefined,
) {
  const hintId = hint ? `${id}-hint` : undefined
  const errorId = error ? `${id}-error` : undefined
  const describedBy = [extra, hintId, errorId].filter(Boolean).join(' ') || undefined
  return { hintId, errorId, describedBy }
}
