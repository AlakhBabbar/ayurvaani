import { Skeleton } from '@/components/ui/Skeleton'

/** Placeholder in the shape of the token screen: title, the slip, and two lines under it. */
export function TokenSkeleton() {
  return (
    <div className="flex flex-col items-center gap-6">
      <Skeleton className="h-8 w-48" />
      <Skeleton className="aspect-[200/220] w-64 rounded-card md:w-80" />
      <div className="flex w-full flex-col items-center gap-2">
        <Skeleton className="h-6 w-3/4" />
        <Skeleton className="h-6 w-1/2" />
      </div>
    </div>
  )
}
