/*
 * Remembers, for this browser tab, which visits have already asked for follow-up questions,
 * so going back and forward over the complaint questions does not ask again.
 */

const key = (visitId: string) => `ayurvaani.followUps.${visitId}`

export function hasRequestedFollowUps(visitId: string): boolean {
  try {
    return window.sessionStorage.getItem(key(visitId)) === '1'
  } catch {
    return false
  }
}

export function rememberFollowUpsRequested(visitId: string): void {
  try {
    window.sessionStorage.setItem(key(visitId), '1')
  } catch {
    // Storage blocked: the visit's saved follow-ups still stop a second request once any exist.
  }
}
