import type { ReactNode } from 'react'
import { cx } from './cx.ts'

/**
 * A quiet block of a page or a rail: a small uppercase title (with an `action` at its end) over
 * its content, no card around it. The rail of a Stream page and its "Recent" use it. `rule` draws
 * the strong line of a list that is the point of the page ("What was achieved").
 */
export function EyebrowSection(props: {
  title: ReactNode
  action?: ReactNode
  rule?: boolean
  className?: string
  children: ReactNode
}) {
  return (
    <section className={cx('pb-5', props.className)}>
      <h2
        className={cx(
          'mb-2 flex items-baseline justify-between gap-2 font-sans text-xs font-semibold uppercase tracking-wide',
          props.rule ? 'border-b-2 border-ink pb-1.5 text-ink' : 'text-ink2',
        )}
      >
        <span className="flex items-baseline gap-2">{props.title}</span>
        {props.action && (
          <span className="font-normal normal-case tracking-normal">{props.action}</span>
        )}
      </h2>
      {props.children}
    </section>
  )
}
