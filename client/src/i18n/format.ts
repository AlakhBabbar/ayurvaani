export type MessageValues = Readonly<Record<string, string | number>>

/** Fills `{name}` style placeholders. Unknown placeholders are left as they are. */
export function formatMessage(template: string, values?: MessageValues): string {
  if (!values) return template
  return template.replace(/\{(\w+)\}/g, (match, name: string) =>
    name in values ? String(values[name]) : match,
  )
}
