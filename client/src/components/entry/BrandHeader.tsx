import { BrandMark } from '@/components/illustrations/BrandMark'
import { APP_NAME } from '@/constants/app'

/** Small logo and app name at the top of the welcome screen. */
export function BrandHeader() {
  return (
    <header className="vt-header pt-safe flex min-h-12 items-center justify-center gap-2 px-5 pb-2">
      <BrandMark className="size-7" />
      <span className="text-base font-semibold text-ink">{APP_NAME}</span>
    </header>
  )
}
