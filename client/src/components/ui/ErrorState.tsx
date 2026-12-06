import { ArrowClockwiseIcon, WarningCircleIcon } from '@phosphor-icons/react'
import { Button } from './Button'

export interface ErrorStateProps {
  title: string
  message?: string
  /** Text of the single action, usually "Try again". Shown only together with `onAction`. */
  actionLabel?: string
  onAction?: () => void
}

/** Shown in place of content that failed to load. Announced to screen readers. */
export function ErrorState({ title, message, actionLabel, onAction }: ErrorStateProps) {
  return (
    <div role="alert" className="flex flex-col items-center gap-3 px-5 py-12 text-center">
      <WarningCircleIcon size={40} weight="duotone" aria-hidden className="mb-2 text-danger" />
      <h2 className="text-xl font-semibold text-ink">{title}</h2>
      {message && <p className="max-w-sm text-base text-ink-soft">{message}</p>}
      {actionLabel && onAction && (
        <Button
          variant="secondary"
          className="mt-3"
          leadingIcon={<ArrowClockwiseIcon size={20} />}
          onClick={onAction}
        >
          {actionLabel}
        </Button>
      )}
    </div>
  )
}
