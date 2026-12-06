import { TokenArt } from '@/components/illustrations/TokenArt'

type TokenTicketProps = { token: string }

/**
 * The printed queue slip with the real token written on it as live text. The box keeps the
 * art's 200 x 220 shape, so percentages map straight onto the empty area TokenArt leaves for
 * the number (30% to 70% of the width, 42% to 71% of the height). The number is sized in
 * container units so it always fits that area, and fades in once the slip has printed.
 */
export function TokenTicket({ token }: TokenTicketProps) {
  return (
    <div dir="ltr" className="@container relative aspect-[200/220] w-64 md:w-80">
      <TokenArt className="size-full" />
      <p
        className={
          'tabular absolute inset-x-[30%] top-[42%] flex h-[29%] items-center justify-center ' +
          'text-[length:13cqw] leading-none font-bold whitespace-nowrap text-ink ' +
          'opacity-100 transition-opacity delay-[1600ms] duration-500 ease-out starting:opacity-0 ' +
          'motion-reduce:transition-none'
        }
      >
        {token}
      </p>
    </div>
  )
}
