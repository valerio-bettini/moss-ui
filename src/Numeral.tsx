import type { HTMLAttributes } from 'react'
import { cx } from './cx.ts'

const TILE =
  'numeral grid size-11 place-items-center rounded-lg bg-accent-soft font-serif text-numeral-tile font-semibold italic leading-none shadow-tile'
const PLAIN = 'numeral block font-serif text-5xl font-semibold italic leading-none'

/**
 * A serif number that opens a goal (its order). It takes the Stream
 * colour of the `Card` it sits in (the accent when the card has none). `tile` sets it in a soft
 * neutral tile (the accent tint, never a Stream colour). Decorative large type: the text beside
 * it carries the meaning.
 */
export function Numeral({
  tile,
  className,
  ...rest
}: HTMLAttributes<HTMLSpanElement> & { tile?: boolean }) {
  return <span className={cx(tile ? TILE : PLAIN, className)} {...rest} />
}
