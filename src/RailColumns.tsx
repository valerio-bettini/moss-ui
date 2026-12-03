import type { ReactNode } from 'react'

/** The width of the rail; what sits above it (the day arc) takes the same one. */
export const RAIL_WIDTH = 'w-rail-narrow shrink-0 xl:w-rail-wide'

/** The surface of a rail: a quiet sunken inset of the page, with a hairline edge. */
export const RAIL_SURFACE = 'rounded-xl border border-line/45 bg-sunken/70 shadow-sunken'

/**
 * The wide page of Today: the main column and, at its right, a sunken rail (the meetings). The
 * rail is a quiet inset of the page, narrower on a small window; the main column takes the rest.
 */
export function RailColumns(props: { side: ReactNode; children: ReactNode }) {
  return (
    <div className="flex items-start gap-6">
      <div className="min-w-0 flex-1">{props.children}</div>
      <aside className={`${RAIL_WIDTH} ${RAIL_SURFACE} p-4`} data-testid="rail">
        {props.side}
      </aside>
    </div>
  )
}
