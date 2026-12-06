import type { ReactNode } from 'react'

export interface SummaryPartProps {
  heading: string
  children: ReactNode
}

/** One part of the case summary: a short heading and its text. */
export function SummaryPart({ heading, children }: SummaryPartProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <h2 className="text-base font-semibold text-ink-soft">{heading}</h2>
      {children}
    </div>
  )
}
