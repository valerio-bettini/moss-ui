import type { ReactNode } from 'react'
import { DoneMark } from './DoneMark.tsx'

/**
 * The band of finished things under the open ones: a quiet fading rule above, then one slim line
 * each (`DoneBandRow`). Always open, no heading (the green marks say it).
 */
export function DoneBand({ children }: { children: ReactNode }) {
  return (
    <section className="mt-3" data-testid="done-band">
      <div aria-hidden="true" className="fade-rule mb-1" />
      <ul>{children}</ul>
    </section>
  )
}

/**
 * One finished thing as a slim line: the solid green check, its small muted number, the body that
 * takes the room, and the actions at the end.
 */
export function DoneBandRow(props: {
  number: number
  actions?: ReactNode
  children: ReactNode
  [testId: `data-${string}`]: string | boolean
}) {
  const { number, actions, children, ...rest } = props
  return (
    <li className="flex min-h-7 items-center gap-3 py-1.5" {...rest}>
      <DoneMark done />
      <span className="min-w-4 text-xs text-past">{number}</span>
      <div className="min-w-0 flex-1">{children}</div>
      {actions}
    </li>
  )
}
