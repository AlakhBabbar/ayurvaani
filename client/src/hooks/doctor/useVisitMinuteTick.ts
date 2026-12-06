import { useEffect, useState } from 'react'

const TICK_MS = 30_000

/** Re-renders the caller every half minute while `active`, so "waiting for 12 min" stays current. */
export function useVisitMinuteTick(active: boolean): void {
  const [, setTick] = useState(0)
  useEffect(() => {
    if (!active) return
    const timer = window.setInterval(() => setTick((tick) => tick + 1), TICK_MS)
    return () => window.clearInterval(timer)
  }, [active])
}
