import { Screen } from '@/components/ui/Screen'
import { Skeleton } from '@/components/ui/Skeleton'

/** Placeholder in the shape of a question screen: header with progress, title, four tiles, bottom bar. */
export function IntakeSkeleton() {
  return (
    <Screen
      header={
        <div className="pt-safe px-5 pb-2">
          <div className="flex min-h-12 items-center gap-2">
            <Skeleton className="size-10 rounded-full" />
            <div className="flex-1" />
            <Skeleton className="size-10 rounded-full" />
            <Skeleton className="h-10 w-24 rounded-full" />
          </div>
          <Skeleton className="mt-2 h-1.5 w-full rounded-full" />
        </div>
      }
      footer={
        <div className="pb-safe border-t border-line px-5 pt-3">
          <Skeleton className="h-14 w-full" />
        </div>
      }
    >
      <div className="flex flex-col gap-3">
        <Skeleton className="h-8 w-5/6" />
        <Skeleton className="h-8 w-1/2" />
        <Skeleton className="h-5 w-2/3" />
      </div>
      <div className="mt-6 flex flex-col gap-2">
        {[0, 1, 2, 3].map((tile) => (
          <Skeleton key={tile} className="h-16 w-full" />
        ))}
      </div>
    </Screen>
  )
}
