import { QueryClient } from '@tanstack/react-query'
import { ApiError } from '@/services/api'

/** A 4xx means the request itself is wrong, so trying again will not help. */
function shouldRetry(failureCount: number, error: Error): boolean {
  if (error instanceof ApiError && error.status >= 400 && error.status < 500) return false
  return failureCount < 1
}

/** The app's single react-query client. */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: shouldRetry,
      // A kiosk is always in focus; refetching on focus would only cause flicker.
      refetchOnWindowFocus: false,
      staleTime: 30_000,
    },
    mutations: {
      retry: false,
    },
  },
})
