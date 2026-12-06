import { Skeleton } from '@/components/ui/Skeleton'

/** Placeholder in the shape of the talk-or-type screen: header, voice picture, a few messages, composer. */
export function ChatSkeleton() {
  return (
    <div aria-busy className="flex h-dvh flex-col">
      <div className="pt-safe px-5 pb-2">
        <div className="flex min-h-12 items-center gap-2">
          <Skeleton className="size-10 rounded-full" />
          <div className="flex-1" />
          <Skeleton className="size-10 rounded-full" />
          <Skeleton className="h-10 w-24 rounded-full" />
        </div>
        <Skeleton className="mt-2 h-1.5 w-full rounded-full" />
      </div>
      <Skeleton className="mx-auto mt-2 size-36 rounded-full md:size-52" />
      <div className="flex flex-1 flex-col gap-3 px-5 pt-4">
        <Skeleton className="h-16 w-4/5 rounded-card" />
        <Skeleton className="ms-auto h-12 w-3/5 rounded-card" />
      </div>
      <div className="pb-safe flex items-end gap-2 border-t border-line px-5 pt-3">
        <Skeleton className="size-18 rounded-full" />
        <Skeleton className="h-18 flex-1" />
        <Skeleton className="size-14 rounded-full" />
      </div>
    </div>
  )
}
