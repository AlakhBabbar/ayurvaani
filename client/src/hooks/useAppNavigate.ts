import { useCallback } from 'react'
import { useNavigate } from 'react-router'

export interface AppNavigateOptions {
  /** Which way the screens slide. Defaults to forward. */
  direction?: 'forward' | 'back'
  replace?: boolean
}

/** Navigates with a view transition, telling the CSS which way to slide via `html[data-nav]`. */
export function useAppNavigate(): (to: string, options?: AppNavigateOptions) => void {
  const navigate = useNavigate()
  return useCallback(
    (to: string, options: AppNavigateOptions = {}) => {
      document.documentElement.dataset.nav = options.direction ?? 'forward'
      void navigate(to, { replace: options.replace, viewTransition: true })
    },
    [navigate],
  )
}
