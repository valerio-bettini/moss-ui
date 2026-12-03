import type { ReactNode } from 'react'

/** A main column and a side column of the width of the item panel (Week start, step 1 and 2). */
export function SideColumns(props: { side: ReactNode; children: ReactNode }) {
  return (
    <div className="flex items-start gap-5">
      <div className="min-w-0 flex-1">{props.children}</div>
      <div className="w-panel shrink-0">{props.side}</div>
    </div>
  )
}
