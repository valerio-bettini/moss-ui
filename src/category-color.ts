import type { CSSProperties } from 'react'
import type { CategoryColor } from './theme/category-colors.ts'

/** A tint behind a name; the text stays in the ink for contrast. */
export const CATEGORY_TINT = 'border-category-edge bg-category-tint text-ink'
/** A bar on the left edge of a row or card (`.category-bar` in the theme). */
export const CATEGORY_BAR = 'category-bar'
/** An edge along the top of a card (`.category-edge` in the theme). */
export const CATEGORY_EDGE = 'category-edge'

/**
 * Points `--category` at one colour of the theme (`theme/category-colors.css`), so the `bg-category`,
 * `bg-category`, `CATEGORY_TINT`, `CATEGORY_BAR` and `CATEGORY_EDGE` read it. No colour (or a neutral
 * Stream) leaves the element as it is.
 */
export function categoryStyle(color: CategoryColor | null | undefined): CSSProperties | undefined {
  return color ? ({ '--category': `var(--color-category-${color})` } as CSSProperties) : undefined
}
