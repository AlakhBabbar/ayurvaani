import type { ComponentProps } from 'react'
import { SpeakerHighIcon } from '@phosphor-icons/react'
import { pressableClasses } from './buttonStyles'
import { cx } from './cx'

export interface SpeakButtonProps
  extends Omit<ComponentProps<'button'>, 'children' | 'aria-label' | 'aria-pressed'> {
  /** True while the text is being read aloud. Shows moving bars and sets `aria-pressed`. */
  speaking: boolean
  /** Spoken name, e.g. "Listen". */
  label: string
}

/** Small round "listen to this" control, 48px. */
export function SpeakButton({ speaking, label, className, type = 'button', ...rest }: SpeakButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      aria-pressed={speaking}
      className={cx(
        'inline-flex size-12 shrink-0 items-center justify-center rounded-full border',
        pressableClasses,
        speaking
          ? 'border-brand bg-brand-soft text-brand-strong'
          : 'border-line bg-surface text-ink hover:bg-sunken',
        className,
      )}
      {...rest}
    >
      {speaking ? (
        <span aria-hidden className="motion-bars flex h-5 items-center gap-0.5">
          <span className="h-full w-1 rounded-full bg-current" />
          <span className="h-full w-1 rounded-full bg-current" />
          <span className="h-full w-1 rounded-full bg-current" />
          <span className="h-full w-1 rounded-full bg-current" />
        </span>
      ) : (
        <SpeakerHighIcon size={24} aria-hidden className="rtl:-scale-x-100" />
      )}
    </button>
  )
}
