/** Joins class names, skipping empty values. `cx('a', cond && 'b', className)`. */
export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ')
}
