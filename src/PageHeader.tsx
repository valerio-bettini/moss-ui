import type { ReactNode } from 'react'
import type { CategoryColor } from './theme/category-colors.ts'
import { Heading, Paragraph } from './Text.tsx'
import { cx } from './cx.ts'
import { CATEGORY_BAR, CATEGORY_TINT, categoryStyle } from './category-color.ts'

/**
 * The top of a page of one thing (a Stream, a Person): serif title, a line under it, and an aside.
 * With a Stream `categoryColor` the header is a soft block tinted in it, with the Stream bar at its
 * left edge.
 */
export function PageHeader(props: {
  title: string
  /** A line under the title; left out when the page puts its line in `aside`. */
  subtitle?: string
  aside?: ReactNode
  /** A small mark before the title, such as a Stream dot. */
  lead?: ReactNode
  categoryColor?: CategoryColor | null | undefined
}) {
  const tinted = props.categoryColor
  return (
    <div
      className={cx(
        'mb-3.5 flex items-start justify-between gap-4',
        tinted && cx('rounded-xl border py-3 pl-6 pr-4 shadow-raised', CATEGORY_TINT, CATEGORY_BAR),
      )}
      style={categoryStyle(props.categoryColor)}
    >
      <div>
        <Heading level={1} size="page" className="mb-0.5 flex items-center gap-3">
          {props.lead}
          {props.title}
        </Heading>
        {props.subtitle && <Paragraph>{props.subtitle}</Paragraph>}
      </div>
      {props.aside}
    </div>
  )
}
