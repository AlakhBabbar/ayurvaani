/** Shown while a screen's code loads: an empty canvas, so fast loads do not flash a spinner. */
export function RouteFallback() {
  return <div className="min-h-dvh bg-canvas" aria-busy="true" />
}
