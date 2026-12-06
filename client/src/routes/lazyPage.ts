import type { ComponentType } from 'react'

/** Adapts a page module with a default export to the route `lazy` option, so each page is its own chunk. */
export function lazyPage(load: () => Promise<{ default: ComponentType }>) {
  return async () => ({ Component: (await load()).default })
}
