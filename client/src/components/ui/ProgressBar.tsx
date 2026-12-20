import { cx } from './cx'

export interface ProgressBarProps {
  /** 0 to 1. Values outside are clamped. */
  value: number
  /** Spoken name, e.g. "Question 3 of 8". */
  label: string
  className?: string
}

/** Thin progress line. The fill grows from the start edge, so it runs right to left in right-to-left scripts. */
export function ProgressBar({ value, label, className }: ProgressBarProps) {
  const clamped = Math.min(1, Math.max(0, value))
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(clamped * 100)}
      className={cx('h-1.5 w-full overflow-hidden rounded-full bg-sunken', className)}
    >
      <div
        className="h-full w-full origin-left bg-gradient-to-r from-[#1f4e46] to-[#b55d73] transition-transform duration-250 ease-out motion-reduce:transition-none rtl:origin-right"
        style={{ transform: `scaleX(${clamped})` }}
      />
    </div>
  )
}
