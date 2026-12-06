/**
 * Dates and times for the doctor's side, always in the hospital's time zone so every desk
 * shows the same clock whatever the laptop is set to.
 */
const LOCALE = 'en-IN'
const TIME_ZONE = 'Asia/Kolkata'

const timeFormat = new Intl.DateTimeFormat(LOCALE, {
  timeZone: TIME_ZONE,
  hour: 'numeric',
  minute: '2-digit',
  hour12: true,
})

const dateTimeFormat = new Intl.DateTimeFormat(LOCALE, {
  timeZone: TIME_ZONE,
  day: 'numeric',
  month: 'short',
  hour: 'numeric',
  minute: '2-digit',
  hour12: true,
})

const dateFormat = new Intl.DateTimeFormat(LOCALE, {
  timeZone: TIME_ZONE,
  weekday: 'long',
  day: 'numeric',
  month: 'long',
})

/** Time of day, e.g. "10:42 am". */
export function formatTime(iso: string): string {
  return timeFormat.format(new Date(iso))
}

/** Day and time, e.g. "5 Dec, 10:42 am". */
export function formatDateTime(iso: string): string {
  return dateTimeFormat.format(new Date(iso))
}

/** Full day, e.g. "Saturday, 5 December". */
export function formatDate(date: Date): string {
  return dateFormat.format(date)
}

/** Whole minutes from `iso` until `now`. Never negative; 0 for an unreadable date. */
export function minutesSince(iso: string, now: Date = new Date()): number {
  const minutes = Math.floor((now.getTime() - Date.parse(iso)) / 60_000)
  return Number.isFinite(minutes) ? Math.max(0, minutes) : 0
}

/** A length of time, e.g. "under 1 min", "12 min", "1 h 5 min", "2 h". */
export function formatDuration(minutes: number): string {
  const whole = Math.max(0, Math.floor(minutes))
  if (whole < 1) return 'under 1 min'
  if (whole < 60) return `${whole} min`
  const hours = Math.floor(whole / 60)
  const rest = whole % 60
  return rest === 0 ? `${hours} h` : `${hours} h ${rest} min`
}
