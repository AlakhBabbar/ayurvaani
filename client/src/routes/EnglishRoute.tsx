import { Outlet } from 'react-router'
import { EnglishProvider } from '@/providers/EnglishProvider'

/** Wraps the doctor's routes so they always show in English. */
export function EnglishRoute() {
  return (
    <EnglishProvider>
      <Outlet />
    </EnglishProvider>
  )
}
