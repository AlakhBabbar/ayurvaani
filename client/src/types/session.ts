/** Who is using this device right now. Kept in the browser so a refresh does not lose it. */
export interface SessionPerson {
  id: string
  name: string
  /** Sent back to the API as `Authorization: Bearer <token>`. */
  token: string
}
