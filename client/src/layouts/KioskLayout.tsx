import { Outlet } from 'react-router'

/**
 * Canvas for patient screens: one centred column, the whole screen on a phone, sitting
 * frameless on the canvas colour on a kiosk or desktop.
 */
export function KioskLayout() {
  return (
    <div className="min-h-dvh bg-canvas">
      <div className="mx-auto flex min-h-dvh w-full max-w-xl flex-col">
        <Outlet />
      </div>
    </div>
  )
}
