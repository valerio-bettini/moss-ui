import type { ReactNode } from 'react'

/**
 * A short message hung from the header like a paper strap riveted at both ends (stitches inside,
 * a rivet at each end): it drops in, waits, and goes back up (`leaving`). `error` is the pink strap
 * with a red edge, for what failed; the rest is plain.
 */
export function Toast({
  children,
  tone = 'info',
  leaving = false,
}: {
  children: ReactNode
  tone?: 'info' | 'error'
  leaving?: boolean
}) {
  return (
    <div
      className="toast"
      data-testid="toast"
      data-tone={tone}
      data-leaving={leaving ? 'true' : undefined}
    >
      <span aria-hidden="true" className="toast-stitch" />
      <span className="relative">{children}</span>
    </div>
  )
}
