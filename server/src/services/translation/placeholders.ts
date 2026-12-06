/** Matches `{name}`, `{count}` and the like. */
const PLACEHOLDER = /\{(\w+)\}/g
/** The numbered tokens sent in their place. If the translator loses one, that text stays English. */
const TOKEN = /\{(\d+)\}/g

export interface ProtectedText {
  /** The text with each placeholder swapped for `{0}`, `{1}`, ... */
  text: string
  /** Original placeholder names, indexed by token number. */
  names: string[]
}

export function protectPlaceholders(text: string): ProtectedText {
  const names: string[] = []
  const protectedText = text.replace(PLACEHOLDER, (_match, name: string) => {
    let index = names.indexOf(name)
    if (index === -1) index = names.push(name) - 1
    return `{${index}}`
  })
  return { text: protectedText, names }
}

/**
 * Puts the original placeholders back into a translated text.
 * Returns null when a placeholder went missing or an unknown token appeared.
 */
export function restorePlaceholders(translated: string, names: readonly string[]): string | null {
  const seen = new Set<number>()
  let broken = false
  const restored = translated.replace(TOKEN, (match, digits: string) => {
    const index = Number(digits)
    const name = names[index]
    if (name === undefined) {
      broken = true
      return match
    }
    seen.add(index)
    return `{${name}}`
  })
  if (broken || seen.size !== names.length) return null
  return restored
}
