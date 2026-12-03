import type { ReactNode } from 'react'

/**
 * The actions that end a step or a page, kept in view at the bottom of the window, just above the footer while the
 * page scrolls, so the main action is never cut off. It stretches over the page padding and sits
 * under the overlay layer.
 */
export function ActionBar({ children }: { children: ReactNode }) {
  return (
    <div className="sticky bottom-footer z-1 -mx-page-x mt-3 flex items-center justify-end gap-4 border-t border-line bg-background px-page-x py-3">
      {children}
    </div>
  )
}
