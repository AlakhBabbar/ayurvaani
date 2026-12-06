/*
 * Safe wrappers around localStorage. Storage can be full, blocked (private mode) or hold
 * text written by an older version, so every read is validated and every call is guarded.
 */

/** Reads and parses a stored JSON value; returns null when it is missing, unreadable or fails `isValid`. */
export function readStorage<T>(key: string, isValid: (value: unknown) => value is T): T | null {
  try {
    const raw = window.localStorage.getItem(key)
    if (raw === null) return null
    const value: unknown = JSON.parse(raw)
    return isValid(value) ? value : null
  } catch {
    return null
  }
}

/** Stores a value as JSON. Fails silently: losing a cached value is never fatal. */
export function writeStorage(key: string, value: unknown): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Storage full or blocked: the app keeps working from memory.
  }
}

/** Removes a stored value. */
export function removeStorage(key: string): void {
  try {
    window.localStorage.removeItem(key)
  } catch {
    // Storage blocked: nothing to remove.
  }
}

/** Removes every stored key that starts with `prefix`, except `keep`. */
export function removeStorageByPrefix(prefix: string, keep?: string): void {
  try {
    const stale: string[] = []
    for (let index = 0; index < window.localStorage.length; index += 1) {
      const key = window.localStorage.key(index)
      if (key !== null && key.startsWith(prefix) && key !== keep) stale.push(key)
    }
    stale.forEach((key) => window.localStorage.removeItem(key))
  } catch {
    // Storage blocked: nothing to clean.
  }
}

/** True for a plain object whose values are all strings. */
export function isStringRecord(value: unknown): value is Record<string, string> {
  return (
    typeof value === 'object' &&
    value !== null &&
    !Array.isArray(value) &&
    Object.values(value).every((entry) => typeof entry === 'string')
  )
}
