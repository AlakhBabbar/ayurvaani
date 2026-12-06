# Ayurvaani design system

Ayurvaani is a hospital check-in app. A patient tells their story in their own language before
meeting the doctor, and the doctor gets a ready case sheet.

## Who uses it

- **Patients**: any adult walking into a government OPD. Many have never used an app. Some
  cannot read well. They use a standing kiosk or their own phone, one hand, in a noisy hall.
- **Doctors**: busy, at a desk, on a laptop. They scan a queue and read one case at a time.

## Principles

1. **One thing per screen.** A patient screen asks one question or makes one request. If a
   screen needs a second paragraph, it is two screens.
2. **Little to read.** A title, at most one short helper line, then the choices. No more than
   six choices visible without scrolling. Every sentence is short and uses everyday words.
3. **Pictures carry meaning.** Every choice has an icon next to its label. Icons never appear
   without a label, except for back, close, speak and listen.
4. **The main action is at the bottom**, full width, within reach of a thumb. There is only
   one filled button on a screen.
5. **Voice is always offered, never required.** Every question can be heard and answered by
   speaking, and can also be read and tapped.
6. **Calm.** Flat colour, quiet borders, no gradients, no glow, no glass, no drop shadows on
   resting elements. Urgency colours appear only when something is urgent.
7. **Familiar on the doctor side.** Tabs, a list, pagination, a detail page. Nothing invented.

## Colour

Tokens are defined in `client/src/styles/index.css` and used through Tailwind classes
(`bg-canvas`, `text-ink-soft`, `border-line`, `bg-brand`, ...). Never write a raw hex value
in a component.

| Token | Use |
| --- | --- |
| `canvas` | page background |
| `surface` | cards, tiles, inputs, bars |
| `sunken` | pressed or inactive fills, skeleton base |
| `line`, `line-strong` | borders and dividers |
| `ink`, `ink-soft`, `ink-faint` | main text, secondary text, placeholder |
| `brand`, `brand-strong`, `brand-soft`, `brand-line`, `on-brand` | main action, current selection, focus |
| `danger`, `danger-soft`, `danger-line` | emergency priority, errors |
| `warn`, `warn-soft`, `warn-line` | urgent priority, cautions |

Brand green is for the main action, the selected choice, focus rings and progress. It is not
decoration. Text on `brand` is `on-brand`. Secondary text on a tinted surface uses the darker
shade of that tint, never grey.

## Type

One family (`font-sans`) for everything. Fixed sizes, no fluid type.

| Use | Class |
| --- | --- |
| Patient question or screen title | `text-2xl font-semibold` (`md:text-3xl` on the kiosk) |
| Choice labels, buttons, inputs on patient screens | `text-lg font-medium` |
| Body and helper text | `text-base text-ink-soft` |
| Doctor screens: body | `text-sm` or `text-base`, titles `text-xl font-semibold` |
| Captions and meta | `text-sm text-ink-soft` |

Nothing on a patient screen is smaller than `text-base`. Nothing anywhere is larger than
`text-3xl` except the queue token on the final screen. Do not use uppercase labels with wide
tracking, small labels above headings, or monospace text for flavour. Numbers that line up
use the `tabular` class.

## Shape and space

- Controls (buttons, inputs, choice tiles): `rounded-control`. Containers: `rounded-card`.
  Chips, badges and round icon buttons: `rounded-full`. Nothing else.
- Touch targets are at least 48px tall; main actions and choice tiles are 56px or more.
- Spacing steps: 2, 3, 4, 6, 8, 12 (Tailwind units). Related things sit 2 to 3 apart, groups
  6 to 8 apart.
- Patient screens are a single column, `max-w-xl`, centred, with `px-5`. Use `min-h-dvh`,
  never `h-screen`. Respect safe areas with `pt-safe` and `pb-safe`.
- Borders do the separating: `border border-line`. `shadow-raised` is only for things that
  float above the page (the bottom action bar while content scrolls under it, a dialog).
- Do not nest cards. Do not put a coloured stripe on the side of a card.

## Icons

`@phosphor-icons/react` only. `weight="regular"` for interface icons, `weight="duotone"` for
the large icons on choice tiles and status moments, `weight="fill"` for a selected state.
Sizes: 20 in dense doctor UI, 24 in controls, 32 on choice tiles. No emoji. No hand-drawn
icon paths. Flip directional icons for right-to-left languages.

## States

Every interactive element has resting, hover, pressed (`active:scale-[0.98]`), focus-visible,
disabled and, where it applies, loading and selected states. Loading content shows a skeleton
in the shape of what is coming; a spinner is only for inside a button. Empty and error states
say what happened and what to do next, with one action.

## Motion

Motion explains a change. It never decorates.

- **Moving between screens**: the old screen slides out and the new one slides in, forward or
  back, using the browser's view transitions. 300ms, `ease-out` token.
- **Choosing an answer**: the tile fills and its check mark draws in. 150 to 200ms.
- **Voice**: bars move while the app listens or speaks.
- **The token**: the slip slides out as if printed. This is the one authored moment.
- Press feedback is 100ms. Nothing bounces. Nothing loops unless it shows live activity.
- Everything respects `prefers-reduced-motion`: movement is removed, fades stay.
- Animate `transform`, `opacity` and `clip-path` only.

## Languages

- All visible text comes from the translation files through `useT`. No text literals in JSX.
- Ten languages, one of them right-to-left (Urdu). Use logical classes only: `ms-`, `me-`,
  `ps-`, `pe-`, `start-`, `end-`, `text-start`, `text-end`. Never `ml-`, `mr-`, `pl-`, `pr-`,
  `left-`, `right-`, `text-left`, `text-right`.
- Translated text can be 40% longer than English. Let labels wrap; never truncate a choice.

## Words

Write the way a kind nurse would speak. "What is your name?" not "Enter patient name".
Buttons say what happens: "Continue", "Send to doctor". Errors say what went wrong and what to
do. No dashes used as punctuation, no exclamation marks, no medical jargon on patient screens.

## Accessibility

Text contrast is at least 4.5:1. Every control is reachable by keyboard and has a visible
focus ring. Icon-only buttons have an `aria-label`. Form fields have a visible label above
them. State is never shown by colour alone.
