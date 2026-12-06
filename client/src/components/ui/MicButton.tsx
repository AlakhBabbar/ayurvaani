import type { ComponentProps } from 'react'
import { MicrophoneIcon, WaveformIcon } from '@phosphor-icons/react'
import { pressableClasses } from './buttonStyles'
import { cx } from './cx'

export interface MicButtonProps
  extends Omit<ComponentProps<'button'>, 'children' | 'aria-label' | 'aria-pressed'> {
  /** True while the app is listening. Shows a slow expanding ring and sets `aria-pressed`. */
  listening: boolean
  /** Spoken name, e.g. "Tap to speak" or "Stop". */
  label: string
}

/** Round 72px "tap to speak" control. */
export function MicButton({ listening, label, className, type = 'button', ...rest }: MicButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      aria-pressed={listening}
      className={cx(
        'relative inline-flex size-18 shrink-0 items-center justify-center rounded-full border',
        pressableClasses,
        listening
          ? 'border-brand bg-brand text-on-brand'
          : 'border-brand-line bg-brand-soft text-brand-strong hover:border-brand',
        className,
      )}
      {...rest}
    >
      {listening && (
        <span aria-hidden className="motion-listen absolute inset-0 rounded-full border-2 border-brand" />
      )}
      {listening ? (
        <WaveformIcon size={32} aria-hidden />
      ) : (
        <MicrophoneIcon size={32} aria-hidden />
      )}
    </button>
  )
}
