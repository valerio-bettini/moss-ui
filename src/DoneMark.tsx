import { useEffect, useRef, useState } from 'react'
import { Icon } from './Icon.tsx'
import { cx } from './cx.ts'

/**
 * The round tick of an item: empty, or filled green with a check once it is done. When an item
 * becomes done while it is on screen the tick is made as ink: it spreads from the middle, rings once
 * and draws its check (never on first load; the theme stops it under reduced motion). The class that
 * plays it is taken off when it has played, so that the hover state of a done tick works as ever.
 * Decorative: the state pill beside it says "Done".
 */

/** A little more than the longest of the animations (`.done-mark-pop`). */
const INK_MS = 700

export function DoneMark({ done }: { done: boolean }) {
  const was = useRef(done)
  const [pop, setPop] = useState(false)
  useEffect(() => {
    const starts = done && !was.current
    setPop(starts)
    was.current = done
    if (!starts) return
    const timer = setTimeout(() => setPop(false), INK_MS)
    return () => clearTimeout(timer)
  }, [done])
  return (
    <span
      aria-hidden="true"
      className={cx('done-mark', done && 'done-mark-on', pop && 'done-mark-pop')}
    >
      <Icon name="done" tone="inherit" />
    </span>
  )
}
