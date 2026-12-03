import type { HTMLAttributes, Ref } from 'react'
import type { CategoryColor } from './theme/category-colors.ts'
import { cx } from './cx.ts'
import { CATEGORY_BAR, CATEGORY_EDGE, CATEGORY_TINT, categoryStyle } from './category-color.ts'

const SIZES = {
  board: 'rounded-lg py-2.5 pl-4 pr-3',
  /** A card around a table: the cells bring their own padding. */
  table: 'rounded-xl px-2.5 pb-3 pt-1.5',
  /** A card of table rows: the rows bring their own padding and edge. */
  flat: 'overflow-hidden rounded-xl',
  row: 'min-h-14 rounded-xl py-2 pl-5 pr-4',
  /** A goal cell of Today: a step above a row (`shadow-raised`), tight so four fit. */
  cell: 'rounded-xl py-2.5 pl-3 pr-3.5',
  panel: 'rounded-xl p-4',
  message: 'rounded-xl p-6',
  dialog: 'rounded-xl p-8',
  empty: 'rounded-xl px-5 py-24',
} as const

/**
 * The depth of a card (mockup elevation levels): a Board card or a row is level 1 (`shadow-card`,
 * on the raised colour), every container is level 2 (`shadow-raised`), and so is a goal cell (on the raised colour).
 */
const ROW_DEPTH = 'bg-raised shadow-card'
const CONTAINER_DEPTH = 'bg-surface shadow-raised'
const CELL_DEPTH = 'bg-raised shadow-raised'
const DEPTH: Partial<Record<keyof typeof SIZES, string>> = {
  board: ROW_DEPTH,
  row: ROW_DEPTH,
  cell: CELL_DEPTH,
}

const LIFTS = {
  /** The size's own depth. */
  none: '',
  /** A container a step higher off the page (the Today cards, tables). */
  layered: CONTAINER_DEPTH,
  /** Open above the rest (a picker, an open row): level 3. */
  raised: 'bg-raised shadow-lift',
  float: 'bg-raised shadow-float',
} as const

/** A card or row that rises 1px under the pointer, a step up in depth (the `lift` role). */
const HOVER_LIFT =
  'transition lift-spring hover:-translate-y-px hover:shadow-lift active:translate-y-px active:shadow-card'

type CardProps = HTMLAttributes<HTMLElement> & {
  as?: 'div' | 'li' | 'aside' | 'form'
  size?: keyof typeof SIZES
  /** Keyboard selection ring. */
  selected?: boolean
  dragging?: boolean
  /** A bar on the left edge in this Stream colour (the Board card of a coloured Stream). */
  categoryColor?: CategoryColor | null | undefined
  /** Where the Stream colour sits: the left `bar` (default) or the `top` edge. */
  categoryEdge?: 'bar' | 'top'
  /** With a Stream colour: the whole card is tinted in it, like the header of a Stream page. */
  tinted?: boolean
  /** A stronger border in the danger tone, for a card that needs attention now (due today or overdue). */
  alert?: boolean
  /** Lifted off the page: `raised` (a picker, an open row) or `float` (a modal). */
  lift?: keyof typeof LIFTS
  /** Rises 1px with a deeper shadow under the pointer (Board cards, rows of a list). */
  hoverLift?: boolean
  ref?: Ref<HTMLElement>
}

/** Card: a surface with a soft border and paper shadow, at one of the sizes of the design system. */
export function Card({
  as = 'div',
  size = 'panel',
  selected,
  dragging,
  categoryColor,
  categoryEdge = 'bar',
  tinted,
  alert,
  lift = 'none',
  hoverLift,
  className,
  style,
  ...rest
}: CardProps) {
  const Tag = as as 'div'
  const tint = tinted && categoryColor
  const classes = cx(
    'border',
    tint
      ? cx(CATEGORY_TINT, 'shadow-raised')
      : cx(
          alert ? 'alert-edge' : 'border-line-soft',
          lift === 'none' ? (DEPTH[size] ?? CONTAINER_DEPTH) : LIFTS[lift],
        ),
    SIZES[size],
    selected && 'is-selected',
    hoverLift && HOVER_LIFT,
    dragging && '-rotate-1 opacity-60 shadow-float',
    categoryColor && (categoryEdge === 'top' ? CATEGORY_EDGE : CATEGORY_BAR),
    className,
  )
  return (
    <Tag
      className={classes}
      data-selected={selected ? 'true' : undefined}
      style={{ ...categoryStyle(categoryColor), ...style }}
      {...(rest as HTMLAttributes<HTMLDivElement>)}
    />
  )
}
