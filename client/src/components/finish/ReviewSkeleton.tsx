import { Skeleton } from '@/components/ui/Skeleton'

const SECTIONS = [3, 2]

/** Placeholder in the shape of the review list: title, helper line, then sections of rows. */
export function ReviewSkeleton() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-3">
        <Skeleton className="h-8 w-3/4" />
        <Skeleton className="h-6 w-full" />
      </div>
      {SECTIONS.map((rows, section) => (
        <div key={section} className="flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <Skeleton className="size-14 rounded-full" />
            <Skeleton className="h-6 w-32" />
          </div>
          <div className="divide-y divide-line rounded-card border border-line bg-surface">
            {Array.from({ length: rows }, (_, row) => (
              <div key={row} className="flex items-start gap-3 px-5 py-4">
                <div className="flex flex-1 flex-col gap-2">
                  <Skeleton className="h-5 w-2/3" />
                  <Skeleton className="h-6 w-1/3" />
                </div>
                <Skeleton className="h-6 w-16" />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
