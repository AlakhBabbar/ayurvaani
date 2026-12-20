import type { ReactNode } from 'react'
import { ArrowLeftIcon } from '@phosphor-icons/react'
import { cx } from './cx'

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
    <header className={cx('vt-header pt-safe mb-4 bg-transparent px-5 pb-2', className)}>
      <div className="flex min-h-12 items-center gap-3">
        {onBack && (
          <button
            type="button"
            aria-label={backLabel}
            onClick={onBack}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-stone-200/80 bg-white/80 text-ink transition-all duration-150 hover:border-rose-200 hover:bg-rose-50/70 active:scale-[0.97]"
          >
            <ArrowLeftIcon size={20} className="rtl:-scale-x-100" />
          </button>
        )}
        <p className="min-w-0 flex-1 text-base font-medium text-ink-soft">{title}</p>
        {trailing && <div className="flex shrink-0 items-center gap-2">{trailing}</div>}
      </div>
      {progress && <div className="pt-3">{progress}</div>}
    </header>
  )
}
