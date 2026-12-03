import type { HTMLAttributes } from 'react'
import { cx } from './cx.ts'

const BASE = 'flex gap-4 rounded-lg border border-dashed border-line bg-background'

/**
 * Invitation: a dashed, optional prompt. By default text on the left and an action on the right;
 * `stacked` puts the action under the text, for a narrow column. `compact` is the thin strip (a
 * rail): tighter padding and gap, the content lays itself out.
 */
export function Invitation({
  stacked,
  compact,
  className,
  ...rest
}: HTMLAttributes<HTMLDivElement> & { stacked?: boolean; compact?: boolean }) {
  const layout = stacked ? 'flex-col' : 'items-center justify-between'
  const room = compact ? 'flex-col gap-0.5 px-3.5 py-1.5' : 'px-4.5 py-4'
  return <div className={cx(BASE, compact ? room : cx(layout, room), className)} {...rest} />
}
