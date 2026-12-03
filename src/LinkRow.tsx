import type { ReactNode } from 'react'
import { Icon } from './Icon.tsx'

/**
 * A link of a Links list: a title and a 12px caption on the left, actions on the right.
 * With `href` the title opens in a new tab (`noopener noreferrer`, so the page cannot reach back);
 * without it the title is plain text. An external-link icon leads the row.
 */
export function LinkRow(props: {
  title: string
  caption: string
  href?: string
  actions?: ReactNode
  /** One quiet line, no caption and no rule: a few links in the rail of a page. */
  compact?: boolean
}) {
  const { compact } = props
  return (
    <li
      className={
        compact
          ? 'flex items-center justify-between gap-x-2 py-1'
          : 'flex flex-wrap items-start justify-between gap-x-3 gap-y-1.5 border-b border-line px-1.5 py-2 last:border-0'
      }
    >
      <div
        className={
          compact
            ? 'flex min-w-0 flex-1 items-center gap-1.5'
            : 'flex min-w-40 flex-1 items-start gap-1.5'
        }
      >
        <Icon name="externalLink" className={compact ? 'shrink-0' : 'mt-0.5'} />
        <div className="min-w-0">
          {props.href ? (
            <a
              href={props.href}
              target="_blank"
              rel="noopener noreferrer"
              className="break-words font-strong underline decoration-line underline-offset-4"
            >
              {props.title}
            </a>
          ) : (
            <span className="break-words font-strong">{props.title}</span>
          )}
          {!compact && <small className="block text-xs text-ink2">{props.caption}</small>}
        </div>
      </div>
      {props.actions && <div className="flex shrink-0 items-center gap-2">{props.actions}</div>}
    </li>
  )
}
