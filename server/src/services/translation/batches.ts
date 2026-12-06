/** Strings in one request are joined with a newline; the translator keeps line breaks in place. */
export const BATCH_SEPARATOR = '\n'

/**
 * Upper bound for the joined text of one request. The screen-text model takes 2000 characters;
 * the rest is margin.
 */
export const MAX_BATCH_LENGTH = 1500

/**
 * Groups strings (by index) into requests whose joined text stays under `maxLength` characters.
 * A string that holds a line break of its own always goes alone, since it cannot be split back.
 */
export function planBatches(
  texts: readonly string[],
  maxLength: number = MAX_BATCH_LENGTH,
): number[][] {
  const batches: number[][] = []
  let current: number[] = []
  let currentLength = 0

  texts.forEach((text, index) => {
    if (text.includes(BATCH_SEPARATOR)) {
      batches.push([index])
      return
    }
    const added =
      current.length === 0 ? text.length : currentLength + BATCH_SEPARATOR.length + text.length
    if (current.length > 0 && added > maxLength) {
      batches.push(current)
      current = [index]
      currentLength = text.length
      return
    }
    current.push(index)
    currentLength = added
  })
  if (current.length > 0) batches.push(current)
  return batches
}

/** Splits a translated batch back into its pieces, or null when the count does not match. */
export function splitBatch(translated: string, expected: number): string[] | null {
  const parts = translated.split(/\r?\n/)
  return parts.length === expected ? parts : null
}
