import type { ReactNode } from 'react'

type ArtFrameProps = {
  viewBox: string
  className?: string
  children: ReactNode
}

/** Decorative SVG root: hidden from screen readers, sized by the caller's class. */
export function ArtFrame({ viewBox, className, children }: ArtFrameProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={viewBox}
      className={className}
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  )
}
