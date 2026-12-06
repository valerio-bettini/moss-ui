import { useEffect, useRef } from 'react'
import { createArmTimer, parseCssTime } from './arm-timer.ts'
import { Icon, type IconSource } from './Icon.tsx'
import { cx } from './cx.ts'
import { useEscapeLayer } from './layers.ts'

const FALLBACK_MS = 4000 // used only if the theme token cannot be read

/**
 * A button that asks for confirmation. A click arms it: the label becomes `confirmLabel` and its
 * background is a bar that starts full and empties right to left. Clicking (or Enter/Space on)
 * the armed button before it empties confirms; when the bar empties it returns to idle and
 * nothing happens. Esc cancels. The duration is the `--confirm-duration` theme token unless
 * `durationMs` overrides it. With `iconOnly` only the icon shows (the bar still empties). Controlled: the owner keeps `armed`, so a command can arm it.
 */
export function ConfirmButton(props: {
  label: string
  /** Shown before the label, also while armed. */
  icon?: IconSource
  /** Shows only the icon (which needs `icon`); the label stays as the tooltip and for tests. */
  iconOnly?: boolean
  /** What the button says while armed ("Confirm", "Delete"): the app's own words. */
  confirmLabel: string
  /** A tooltip; an icon-only button says its text while armed, and otherwise this (its text without one). */
  title?: string
  durationMs?: number
  armed: boolean
  onArmedChange: (armed: boolean) => void
  onConfirm: () => void
}) {
  const button = useRef<HTMLButtonElement>(null)
  const { armed } = props
  // The callback is kept in a ref so a new closure on each render cannot restart the timer.
  const onArmedChange = useRef(props.onArmedChange)
  onArmedChange.current = props.onArmedChange
  useEscapeLayer(() => onArmedChange.current(false), armed)

  useEffect(() => {
    const el = button.current
    if (!armed || !el) return
    el.focus()
    const token = parseCssTime(getComputedStyle(el).getPropertyValue('--confirm-duration'))
    const ms = props.durationMs ?? (Number.isNaN(token) ? FALLBACK_MS : token)
    const timer = createArmTimer(ms, () => onArmedChange.current(false))
    timer.arm()
    return () => timer.disarm()
  }, [armed, props.durationMs])

  const text = armed ? props.confirmLabel : props.label
  return (
    <button
      ref={button}
      type="button"
      title={props.iconOnly && (armed || !props.title) ? text : props.title}
      className={cx(
        props.iconOnly ? 'btn-icon' : 'btn-small',
        'relative overflow-hidden',
        armed && 'is-armed',
      )}
      style={
        props.durationMs ? ({ '--confirm-duration': `${props.durationMs}ms` } as object) : undefined
      }
      onClick={() => {
        if (!armed) return props.onArmedChange(true)
        props.onArmedChange(false)
        props.onConfirm()
      }}
    >
      {armed && <span className="confirm-bar" />}
      <span className="relative inline-flex items-center gap-1.5">
        {props.icon && <Icon name={props.icon} tone="inherit" />}
        {props.iconOnly ? <span className="sr-only">{text}</span> : text}
      </span>
    </button>
  )
}
