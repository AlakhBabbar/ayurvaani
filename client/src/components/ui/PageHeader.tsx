import type { ReactNode } from 'react'
import { ArrowLeftIcon } from '@phosphor-icons/react'
import { cx } from './cx'
import { IconButton } from './IconButton'

type BackProps =
  | {
      /** Shows the back button. Needs `backLabel`. */
      onBack: () => void
      /** Spoken name of the back button. */
      backLabel: string
    }
  | { onBack?: undefined; backLabel?: undefined }

export type PageHeaderProps = BackProps & {
  /** Short screen name. The question itself belongs in the content as the `h1`. */
  title?: string
  /** Controls on the end side, e.g. a language button. */
  trailing?: ReactNode
  /** Shown under the row, usually a ProgressBar. */
  progress?: ReactNode
  className?: string
}

/** Top row of a patient screen. Stays at the top while content scrolls and clears the notch. */
export function PageHeader({ onBack, backLabel, title, trailing, progress, className }: PageHeaderProps) {
  return (
    <header className={cx('vt-header pt-safe sticky top-0 z-10 bg-canvas px-5 pb-2', className)}>
      <div className="flex min-h-12 items-center gap-2">
        {onBack && (
          <IconButton
            label={backLabel}
            icon={<ArrowLeftIcon size={24} className="rtl:-scale-x-100" />}
            onClick={onBack}
            className="-ms-3"
          />
        )}
        <p className="min-w-0 flex-1 text-base font-medium text-ink-soft">{title}</p>
        {trailing && <div className="flex shrink-0 items-center gap-2">{trailing}</div>}
      </div>
      {progress && <div className="pt-2">{progress}</div>}
    </header>
  )
}
