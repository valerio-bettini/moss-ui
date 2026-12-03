import type { HTMLAttributes } from 'react'
import { cx } from './cx.ts'

/**
 * A paper tag held by one rivet at its top left corner (2026-12-01): a quiet note that waits to be
 * taken up (the Week review invitation). It sways a little about its rivet, a moment every eight
 * seconds and still the rest of the time; it stops while the pointer or the keyboard is on it, and
 * under reduced motion it never moves. Solid-edged on purpose: a dashed edge says "optional" and
 * this is a thing hung up.
 */
export function HangingTag({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx('hang-tag', className)} {...rest} />
}
