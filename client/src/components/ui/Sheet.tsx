import { useEffect, useId, useRef, type ReactNode } from 'react'
import { XIcon } from '@phosphor-icons/react'
import { IconButton } from './IconButton'

export interface SheetProps {
  open: boolean
  /** Called on the close button, Escape, or a tap on the backdrop. Set `open` to false in it. */
  onClose: () => void
  title: string
  /** Spoken name of the close button. */
  closeLabel: string
  children: ReactNode
}

/**
 * Modal on the native `<dialog>`: a bottom sheet on phones, a centred panel from `sm` up.
 * The browser traps focus, closes on Escape and returns focus to the opener. Enter and exit
 * animations live in `.motion-sheet` (motion.css).
 */
export function Sheet({ open, onClose, title, closeLabel, children }: SheetProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useId()

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      // Escape closes the dialog natively; tell the owner so its state follows.
      onClose={() => {
        if (open) onClose()
      }}
      // The panel fills the dialog box, so a click that lands on the dialog itself is the backdrop.
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
      className="motion-sheet m-0 mt-auto max-h-[85dvh] w-full max-w-none overflow-y-auto rounded-t-card border-0 bg-surface p-0 text-ink shadow-raised backdrop:bg-ink/40 sm:m-auto sm:w-[calc(100%-2rem)] sm:max-w-lg sm:rounded-card"
    >
      <div className="sticky top-0 flex items-center gap-3 bg-surface ps-5 pe-3 pt-3 pb-2">
        <h2 id={titleId} className="min-w-0 flex-1 text-xl font-semibold">
          {title}
        </h2>
        <IconButton label={closeLabel} icon={<XIcon size={24} />} onClick={onClose} />
      </div>
      <div className="pb-safe px-5">{children}</div>
    </dialog>
  )
}
