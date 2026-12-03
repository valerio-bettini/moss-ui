const RADIUS = 16
const FULL = 100

/**
 * A ring that fills as `done` grows towards `total`, with the fraction ("1/2") inside it: the
 * progress of a Today card. The `title` says it in words. Nothing is drawn for an empty total.
 * `compact` is the small one of a Board card (its steps).
 */
export function ProgressRing({
  done,
  total,
  compact = false,
  testId = 'done-progress',
}: {
  done: number
  total: number
  compact?: boolean
  testId?: string
}) {
  if (total <= 0) return null
  const filled = Math.min(FULL, Math.round((done / total) * FULL))
  return (
    <span
      className={`relative inline-grid shrink-0 place-items-center ${compact ? 'size-9' : 'size-11.5'}`}
      title={`${done} of ${total} done`}
      data-testid={testId}
    >
      <svg viewBox="0 0 40 40" aria-hidden="true" className="absolute inset-0 -rotate-90">
        <circle
          cx="20"
          cy="20"
          r={RADIUS}
          fill="none"
          strokeWidth="4.5"
          className="stroke-sunken"
        />
        <circle
          cx="20"
          cy="20"
          r={RADIUS}
          fill="none"
          strokeWidth="4.5"
          strokeLinecap="round"
          pathLength={FULL}
          className="ring-fill stroke-done"
          strokeDasharray={`${filled} ${FULL}`}
          data-testid="progress-ring-fill"
        />
      </svg>
      <b className={`relative font-bold text-ink2 ${compact ? 'text-key-hint' : 'text-xs'}`}>
        {done}/{total}
      </b>
    </span>
  )
}
