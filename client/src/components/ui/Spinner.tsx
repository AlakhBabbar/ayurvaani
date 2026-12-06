import { CircleNotchIcon } from '@phosphor-icons/react'
import { cx } from './cx'

export interface SpinnerProps {
  /** Pixel size. Defaults to 20, which fits inside a button. */
  size?: number
  className?: string
}

/** Small decorative spinner for inside a busy button. Mark the button itself `aria-busy`. */
export function Spinner({ size = 20, className }: SpinnerProps) {
  return (
    <CircleNotchIcon size={size} aria-hidden className={cx('shrink-0 animate-spin', className)} />
  )
}
