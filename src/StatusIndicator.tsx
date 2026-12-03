import type { HTMLAttributes } from 'react'

const COLORS = { up: 'bg-done', down: 'bg-blocked', checking: 'bg-past' } as const

/** Status dot with a tooltip reachable by focus (it opens upwards: the dot lives in the footer); the colour is never the only signal. */
export function StatusIndicator({
  state,
  label,
  ...rest
}: { state: keyof typeof COLORS; label: string } & HTMLAttributes<HTMLSpanElement>) {
  return (
    <span className="group relative inline-flex" {...rest}>
      <span
        // biome-ignore lint/a11y/noNoninteractiveTabindex: the dot is focusable so its tooltip is reachable by keyboard
        tabIndex={0}
        role="img"
        aria-label={label}
        aria-describedby="server-status-tip"
        className={`inline-block h-3 w-3 rounded-full ${COLORS[state]}`}
      />
      <span
        id="server-status-tip"
        className="pointer-events-none absolute bottom-5 left-0 z-10 hidden whitespace-nowrap rounded-xs border border-line-soft bg-surface px-2 py-0.5 shadow-raised text-xs text-ink group-focus-within:block group-hover:block"
      >
        {label}
      </span>
      <span aria-live="polite" className="sr-only">
        {label}
      </span>
    </span>
  )
}
