import { type ReactNode, useEffect, useRef } from 'react'
import { Icon } from './Icon.tsx'
import { cx } from './cx.ts'

/**
 * One row of a pick list whose search input keeps the focus (the People and the time zone
 * pickers): the active row is shaded, the chosen one is ticked after what `children` draw. A
 * press never takes the focus from the input. The keyboard works on the input, not on the row.
 */
export function ListOption(props: {
  id?: string | undefined
  label?: string | undefined
  active: boolean
  selected: boolean
  /** A quieter row (the one that clears a choice or makes a new thing). */
  muted?: boolean | undefined
  onHover: () => void
  onChoose: () => void
  children: ReactNode
}) {
  return (
    // biome-ignore lint/a11y/useKeyWithClickEvents: the keyboard works on the search input, which keeps the focus
    <div
      id={props.id}
      role="option"
      tabIndex={-1}
      aria-label={props.label}
      aria-selected={props.selected}
      data-active={props.active}
      className={cx(
        'flex cursor-pointer items-center gap-2 rounded-sm px-2.5 py-1.5 text-note text-ink',
        props.muted && 'text-ink2',
        props.active && 'bg-sunken is-selected',
      )}
      onMouseDown={(event) => event.preventDefault()}
      onMouseMove={props.onHover}
      onClick={props.onChoose}
    >
      {props.children}
      {props.selected && <Icon name="done" tone="accent" />}
    </div>
  )
}

/** The ref of a list's box: the active row (`data-active`) is scrolled into view when it changes. */
export function useActiveRowInView(active: number) {
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => {
    box.current?.querySelector('[data-active="true"]')?.scrollIntoView({ block: 'nearest' })
  }, [active])
  return box
}
