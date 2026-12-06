import { line, tone } from './art'

type LeafProps = {
  /** Where the stem end sits; the leaf grows upward from here before rotation. */
  x: number
  y: number
  angle?: number
  size?: number
  fill?: string
  /** Motion class; the leaf turns around its stem end. */
  className?: string
}

/** A simple neem leaf: pointed oval with a midrib. 34 units long at size 1. */
export function Leaf({ x, y, angle = 0, size = 1, fill = tone.mid, className }: LeafProps) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${size})`}>
      <g className={className}>
        <path d="M0 0C-10-8-11-24 0-34C11-24 10-8 0 0Z" fill={fill} />
        <path d="M0-3V-25" stroke={tone.brand} {...line} />
      </g>
    </g>
  )
}
