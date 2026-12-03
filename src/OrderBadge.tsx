import type { HTMLAttributes } from 'react'
import { cx } from './cx.ts'

/**
 * A number in a small circle: the order of a goal, a step of Week start. `muted`
 * is for a step that is not the current one.
 */
export function OrderBadge({
  muted,
  className,
  ...rest
}: HTMLAttributes<HTMLSpanElement> & { muted?: boolean }) {
  const tone = muted ? 'border-line text-past' : 'border-accent text-accent'
  return (
    <span
      className={cx(
        'inline-flex size-6 shrink-0 items-center justify-center rounded-full border text-xs font-semibold',
        tone,
        className,
      )}
      {...rest}
    />
  )
}
