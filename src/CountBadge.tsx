import type { HTMLAttributes } from 'react'
import { cx } from './cx.ts'

/**
 * A small count beside a label (the notes waiting on the Inbox link): the accent (green) on its soft
 * tint, as the mockup; the theme has no tertiary colour, and the accent is the action colour of the
 * nav. It is information, not an alarm (no danger colour); the caller leaves it out at 0.
 */
export function CountBadge({ className, ...rest }: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cx(
        'inline-flex min-w-5 items-center justify-center rounded-full bg-accent-soft px-1.5 text-nav-hint font-bold leading-4.5 text-accent',
        className,
      )}
      {...rest}
    />
  )
}
