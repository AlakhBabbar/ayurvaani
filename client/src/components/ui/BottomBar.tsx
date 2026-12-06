import type { ReactNode } from 'react'
import { cx } from './cx'

export interface BottomBarProps {
  /** The one filled action: `<Button size="lg" fullWidth>`. */
  primary: ReactNode
  /** Optional quiet action under it, e.g. a ghost "Skip" button. */
  secondary?: ReactNode
  className?: string
}

/** Bottom-anchored action area of a patient screen, within thumb reach, above the home bar. */
export function BottomBar({ primary, secondary, className }: BottomBarProps) {
  return (
    <footer
      className={cx(
        'vt-footer pb-safe sticky bottom-0 z-10 flex flex-col gap-2 border-t border-line bg-canvas px-5 pt-3',
        className,
      )}
    >
      {primary}
      {secondary}
    </footer>
  )
}
