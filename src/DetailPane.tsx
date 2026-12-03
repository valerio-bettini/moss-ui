import type { ReactNode } from 'react'

/**
 * The side of a master-detail page (the People list): a column of cards beside the table that
 * stays in view while the table scrolls, and scrolls on its own when it is taller than the screen.
 */
export function DetailPane(props: { label: string; children: ReactNode }) {
  return (
    <aside
      aria-label={props.label}
      className="sticky top-sticky-top max-h-pane-max w-pane shrink-0 self-start overflow-y-auto"
    >
      {props.children}
    </aside>
  )
}
