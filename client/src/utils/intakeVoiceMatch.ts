/*
 * Turns what the speech recogniser heard into an answer. Plain text comparison only: the
 * recogniser already writes in the patient's script, so a label is either in the heard words
 * or it is not. Ceiling: misheard or reworded answers do not match; a fuzzy matcher per
 * language would be the upgrade.
 */

interface LabelledOption {
  id: string
  label: string
}

function normalise(text: string): string {
  return text.trim().toLocaleLowerCase().replace(/\s+/g, ' ')
}

/**
 * Id of the option whose label is contained in the heard text, or that contains the heard
 * text. The longest matching label wins, so "chest pain" beats "pain". Null when none match.
 */
export function matchSpokenOption(heard: string, options: readonly LabelledOption[]): string | null {
  const said = normalise(heard).replace(/[.,!?।؟]+$/u, '')
  if (!said) return null
  let best: { id: string; length: number } | null = null
  for (const option of options) {
    const label = normalise(option.label)
    if (!label) continue
    if (said.includes(label) || label.includes(said)) {
      if (!best || label.length > best.length) best = { id: option.id, length: label.length }
    }
  }
  return best?.id ?? null
}

/** Code points of the digit zero in the scripts the app speaks (each block runs zero to nine). */
const DIGIT_ZEROS = [0x30, 0x660, 0x6f0, 0x966, 0x9e6, 0xae6, 0xbe6, 0xc66, 0xce6, 0xd66]

function toAsciiDigit(char: string): string {
  const code = char.codePointAt(0) ?? 0
  const zero = DIGIT_ZEROS.find((start) => code >= start && code <= start + 9)
  return zero === undefined ? char : String(code - zero)
}

/**
 * The first run of digits in the heard text, written with ASCII digits ("४५" becomes "45"),
 * or null. Numbers spoken as words are not read.
 */
export function matchSpokenDigits(heard: string): string | null {
  const run = /\p{Nd}+/u.exec(heard)?.[0]
  return run ? Array.from(run, toAsciiDigit).join('') : null
}
