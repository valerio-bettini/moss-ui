import { useEffect, useState } from 'react'

const ROLL_MS = 400

/**
 * A number that rolls like an odometer when it changes: the old one leaves upward and the new one
 * comes up from below (the other way when it goes down). It shows the new number at once for a
 * screen reader and is still under reduced motion. The first value is drawn as it is.
 */
export function Odometer({ value }: { value: number }) {
  const [seen, setSeen] = useState({ now: value, before: null as number | null })
  if (seen.now !== value) setSeen({ now: value, before: seen.now })
  const { before } = seen
  useEffect(() => {
    if (before === null) return
    const timer = setTimeout(() => setSeen({ now: value, before: null }), ROLL_MS)
    return () => clearTimeout(timer)
  }, [before, value])
  const dir = before !== null && before > value ? 'down' : 'up'
  return (
    <span
      className="odometer"
      data-dir={dir}
      key={before === null ? 'still' : `${before}>${value}`}
    >
      {before !== null && (
        <span aria-hidden="true" className="odometer-out">
          {before}
        </span>
      )}
      <span className={before === null ? undefined : 'odometer-in'}>{value}</span>
    </span>
  )
}
