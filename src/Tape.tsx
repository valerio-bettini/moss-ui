import type { HTMLAttributes } from 'react'
import { cx } from './cx.ts'

/**
 * A strip of washi tape stuck on the top left corner of the row it sits in (the row must be
 * `relative`): sand, a little see-through, with notched ends, tilted a few degrees. It says one
 * short thing about the row and is never a status colour; it does not take part in the layout and
 * does not catch the pointer. Used for "from yesterday" on a Focus row.
 */
export function Tape({ className, ...rest }: HTMLAttributes<HTMLSpanElement>) {
  return <span className={cx('tape', className)} {...rest} />
}
