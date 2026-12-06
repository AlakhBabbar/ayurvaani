/** Design tokens as SVG paint values, so the drawings follow the theme. */
export const tone = {
  soft: 'var(--color-brand-soft)',
  mid: 'var(--color-brand-line)',
  brand: 'var(--color-brand)',
  paper: 'var(--color-surface)',
  rule: 'var(--color-line-strong)',
  warnSoft: 'var(--color-warn-soft)',
  warnMid: 'var(--color-warn-line)',
  warn: 'var(--color-warn)',
} as const

/** The one outline style: 2px on screen at any drawn size, round ends. */
export const line = {
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  vectorEffect: 'non-scaling-stroke',
} as const
