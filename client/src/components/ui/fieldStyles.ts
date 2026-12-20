import { cx } from './cx'

/** Shared look of text inputs. Text is 18px, so iOS does not zoom on focus. */
export function fieldControlClasses(className?: string): string {
  return cx(
    'h-12 w-full rounded-xl border border-line bg-surface px-4 py-3 text-lg leading-relaxed text-ink',
    'transition-all duration-150 ease-out',
    'hover:border-line-strong focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/10',
    'aria-invalid:border-danger aria-invalid:focus:ring-danger/10',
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
