import { Skeleton } from '@/components/ui/Skeleton'

const rows = [0, 1, 2]

/** Shape of the consent screen while its text loads: picture, title and three points. */
export function ConsentSkeleton() {
  return (
    <div className="flex flex-col">
      <Skeleton className="mx-auto size-36 rounded-full md:size-44" />
      <div className="mt-6 flex items-start gap-3">
        <Skeleton className="h-8 flex-1" />
        <Skeleton className="size-12 rounded-full" />
      </div>
      <div className="mt-6 flex flex-col gap-4">
        {rows.map((row) => (
          <div key={row} className="flex items-start gap-3">
            <Skeleton className="size-12 shrink-0 rounded-full" />
            <div className="flex flex-1 flex-col gap-2 pt-2.5">
              <Skeleton className="h-5 w-full" />
              <Skeleton className="h-5 w-2/3" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
