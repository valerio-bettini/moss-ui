import { type KeyboardEvent, type PointerEvent, useRef } from 'react'
import { cx } from './cx.ts'

/** The value a drag of `deltaUnits` leads to: the start moved, kept in range, on the step. */
export function resizedValue(
  start: number,
  deltaUnits: number,
  range: { min: number; max: number; step: number },
): number {
  const raw = Math.min(range.max, Math.max(range.min, start + deltaUnits))
  const snapped = Math.round(raw / range.step) * range.step
  return Math.min(range.max, Math.max(range.min, snapped))
}

/**
 * The bottom edge of a block whose height is its size (a duration on a timeline): a small bar that
 * is dragged down to make the block longer and up to make it shorter, or moved with the arrow keys.
 * It is a vertical slider for assistive technology (`label` names it).
 *
 * The block is the app's: it sets its own height from `value` (`pxPerUnit` says how many pixels one
 * unit stands for). While the bar is dragged `onDrag` gives the size now, smooth and kept in
 * `min`..`max`, so the block can follow the pointer; it gives `null` when the drag ends. `onChange`
 * gives the final size on the `step`, once, on release (and for every key press).
 */
export function ResizeHandle(props: {
  label: string
  value: number
  min: number
  max: number
  step: number
  /** How many pixels one unit of the value stands for (a minute = 5). */
  pxPerUnit: number
  onChange: (value: number) => void
  onDrag?: (size: number | null) => void
  className?: string
}) {
  const { value, min, max, step, pxPerUnit } = props
  // Where the drag started (pointer and size) and the size the pointer has reached.
  const drag = useRef<{ y: number; size: number; reached: number } | null>(null)
  const range = { min, max, step }
  const clamp = (size: number) => Math.min(max, Math.max(min, size))

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    event.currentTarget.setPointerCapture(event.pointerId)
    drag.current = { y: event.clientY, size: value, reached: value }
  }
  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!drag.current) return
    drag.current.reached = clamp(drag.current.size + (event.clientY - drag.current.y) / pxPerUnit)
    props.onDrag?.(drag.current.reached)
  }
  function finish(commit: boolean) {
    const done = drag.current
    drag.current = null
    if (!done) return
    props.onDrag?.(null)
    if (!commit) return
    const next = resizedValue(done.size, done.reached - done.size, range)
    if (next !== value) props.onChange(next)
  }
  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const delta = event.key === 'ArrowDown' ? step : event.key === 'ArrowUp' ? -step : 0
    if (delta === 0) return
    event.preventDefault()
    const next = clamp(value + delta)
    if (next !== value) props.onChange(next)
  }

  return (
    <div
      role="slider"
      tabIndex={0}
      aria-label={props.label}
      aria-orientation="vertical"
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={value}
      title={props.label}
      className={cx(
        'flex cursor-ns-resize touch-none select-none items-center justify-center py-1.5 hover:bg-sunken focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
        props.className,
      )}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={() => finish(true)}
      onPointerCancel={() => finish(false)}
      onKeyDown={onKeyDown}
    >
      <span aria-hidden="true" className="h-1 w-10 rounded-full bg-line" />
    </div>
  )
}
