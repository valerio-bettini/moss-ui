import type { ReactNode } from 'react'
import { cx } from './cx.ts'

/**
 * A page of a notebook: a sheet of paper with a stitched thread down its left margin and three
 * punched holes beside it (2026-11-30, the Week review). The thread is a thin short-dashed line that
 * runs along a solid-edged sheet; a dashed line elsewhere in the theme means "optional", so it is never
 * used on its own. Decorative: nothing in it takes the pointer.
 */
export function NotebookPage({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cx(
        'notebook relative rounded-xl bg-raised py-5 pr-5 pl-9 shadow-raised',
        className,
      )}
      data-testid="notebook-page"
    >
      <span aria-hidden="true" className="notebook-thread" />
      <span aria-hidden="true" className="notebook-holes">
        <i />
        <i />
        <i />
      </span>
      {children}
    </div>
  )
}
