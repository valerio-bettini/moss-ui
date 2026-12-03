import type { CategoryColor } from './theme/category-colors.ts'
import { cx } from './cx.ts'
import { categoryStyle } from './category-color.ts'

/**
 * A small round mark in a Stream's colour, beside its name (the Board filter, the Stream page).
 * Decorative: the name is always written next to it. A soft ring of the Stream's tint keeps
 * it visible on the dark active filter chip. A neutral Stream (no colour) gets a quiet grey dot.
 */
export function ColorDot({
  color,
  className,
}: {
  color: CategoryColor | null
  className?: string
}) {
  return (
    <span
      aria-hidden="true"
      className={cx(
        'inline-block size-2.5 shrink-0 rounded-full',
        color ? 'bg-category ring-2 ring-category-tint' : 'bg-ink2/40',
        className,
      )}
      style={categoryStyle(color)}
    />
  )
}
