import type { HTMLAttributes, ReactNode } from 'react'
import { cx } from './cx.ts'
import { Heading } from './Text.tsx'

/**
 * Board column: a sunken surface with soft depth, a serif title and its count as a small pill,
 * highlighted while a drop is possible.
 */
export function Column({
  title,
  count,
  countTestId,
  dropActive,
  selected,
  action,
  className,
  children,
  ...rest
}: {
  title: string
  count: number
  countTestId?: string
  dropActive?: boolean
  selected?: boolean
  /** A control beside the count (Done: collapse to the strip). */
  action?: ReactNode
  children: ReactNode
} & HTMLAttributes<HTMLElement>) {
  const classes = cx(
    'group rounded-xl border bg-sunken p-3 shadow-sunken transition-colors focus-visible:outline-none',
    dropActive ? 'border-2 border-accent' : 'border-line-soft',
    selected && 'ring-2 ring-ink2',
    className,
  )
  return (
    <section tabIndex={-1} className={classes} {...rest}>
      <Heading
        level={3}
        size="column"
        className="mx-1 mb-3 mt-0.5 flex items-center justify-between gap-3"
      >
        <span>{title}</span>
        <span className="flex items-center gap-1.5">
          <span
            className="min-w-6 rounded-pill bg-surface px-2 text-center font-sans text-xs font-semibold leading-5 text-ink2 shadow-key"
            data-testid={countTestId}
          >
            {count}
          </span>
          {action}
        </span>
      </Heading>
      {children}
    </section>
  )
}
