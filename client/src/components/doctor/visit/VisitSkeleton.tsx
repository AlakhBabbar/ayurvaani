import { Skeleton } from '@/components/ui/Skeleton'
import { useT } from '@/hooks/useT'
import { SummarySkeleton } from './SummarySkeleton'

/** The case sheet's shape while it loads: header lines, the summary, and the side panel. */
export function VisitSkeleton() {
  const { t } = useT('doctorVisit')
  return (
    <div role="status" aria-busy="true" aria-label={t('loading.label')} className="flex flex-col gap-8">
      <div className="flex flex-col gap-3">
        <Skeleton className="h-12 w-28" />
        <div className="flex flex-col gap-3 sm:flex-row sm:justify-between">
          <div className="flex flex-col gap-2">
            <Skeleton className="h-7 w-56" />
            <Skeleton className="h-4 w-72 max-w-full" />
          </div>
          <div className="flex gap-2">
            <Skeleton className="h-7 w-24 rounded-full" />
            <Skeleton className="h-7 w-24 rounded-full" />
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-8 lg:grid lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-x-12">
        <div className="flex flex-col gap-3 lg:col-start-2 lg:row-start-1 lg:self-start lg:rounded-card lg:border lg:border-line lg:bg-surface lg:p-5">
          <Skeleton className="h-5 w-40" />
          <Skeleton className="h-12 w-full" />
        </div>
        <div className="lg:col-start-1 lg:row-start-1">
          <SummarySkeleton />
        </div>
      </div>
    </div>
  )
}
