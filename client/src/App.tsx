import { QueryClientProvider } from '@tanstack/react-query'
import { RouterProvider } from 'react-router'
import { LanguageProvider } from '@/providers/LanguageProvider'
import { SessionProvider } from '@/providers/SessionProvider'
import { router } from '@/routes/router'
import { queryClient } from '@/services/queryClient'

/** The app shell: data cache, language, session, then the screens. */
export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
        <SessionProvider>
          <RouterProvider router={router} />
        </SessionProvider>
      </LanguageProvider>
    </QueryClientProvider>
  )
}
