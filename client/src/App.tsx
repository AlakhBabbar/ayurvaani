import { IconContext } from '@phosphor-icons/react'
import { QueryClientProvider } from '@tanstack/react-query'
import { RouterProvider } from 'react-router'
import { LanguageProvider } from '@/providers/LanguageProvider'
import { SessionProvider } from '@/providers/SessionProvider'
import { router } from '@/routes/router'
import { queryClient } from '@/services/queryClient'

/** The app shell: data cache, language, session, then the screens. */
export default function App() {
  return (
    <IconContext.Provider value={{ weight: 'regular', size: 20 }}>
      <QueryClientProvider client={queryClient}>
        <LanguageProvider>
          <SessionProvider>
            <RouterProvider router={router} />
          </SessionProvider>
        </LanguageProvider>
      </QueryClientProvider>
    </IconContext.Provider>
  )
}
