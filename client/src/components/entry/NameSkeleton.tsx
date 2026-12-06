import { Skeleton } from '@/components/ui/Skeleton'

/** Shape of the name screen while its text loads: title, helper, field and mic. */
export function NameSkeleton() {
  return (
    <div className="flex flex-col">
      <div className="flex items-start gap-3">
        <Skeleton className="h-8 flex-1" />
        <Skeleton className="size-12 rounded-full" />
      </div>
      <Skeleton className="mt-2 h-6 w-3/4" />
      <Skeleton className="mt-8 h-6 w-1/3" />
      <Skeleton className="mt-2 h-14 w-full" />
      <div className="mt-6 flex items-center gap-4">
        <Skeleton className="size-18 rounded-full" />
        <Skeleton className="h-6 flex-1" />
      </div>
    </div>
  )
}
