import { Outlet } from 'react-router'

/**
 * Canvas for patient screens: one centred column, the whole screen on a phone, sitting
 * frameless on the canvas colour on a kiosk or desktop.
 */
export function KioskLayout() {
  return (
    <div className="min-h-dvh px-0 py-0 sm:px-4 sm:py-8">
      <div className="mx-auto flex min-h-dvh w-full max-w-xl flex-col bg-gradient-to-br from-[#e4f0ec]/95 via-[#faf6f7]/95 to-[#f8e6ec]/95 backdrop-blur-md sm:min-h-0 sm:rounded-3xl sm:border sm:border-[#e6d8dc]/80 sm:p-4 sm:ring-1 sm:ring-inset sm:ring-white/80 sm:shadow-[0_4px_16px_rgba(31,78,70,0.08),0_24px_60px_-12px_rgba(181,93,115,0.22),0_0_40px_-10px_rgba(31,78,70,0.14)]">
        <Outlet />
      </div>
    </div>
  )
}
