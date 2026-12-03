import {
  type HTMLAttributes,
  type ReactNode,
  type RefObject,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'
import { createPortal } from 'react-dom'
import { useEscapeLayer } from './layers.ts'
import { type Placement, placePopover } from './place-popover.ts'

const MIN_WIDTH = 176
const MARGIN = 8

/** Where the popover goes now, from the anchor and its own size (it moves with a scroll). */
function usePlacement(anchor: RefObject<HTMLElement | null>, box: RefObject<HTMLElement | null>) {
  const [placement, setPlacement] = useState<Placement | null>(null)
  useLayoutEffect(() => {
    const update = () => {
      if (!anchor.current || !box.current) return
      const rect = anchor.current.getBoundingClientRect()
      const size = { width: box.current.offsetWidth, height: box.current.scrollHeight }
      const viewport = { width: window.innerWidth, height: window.innerHeight }
      setPlacement(placePopover(rect, size, viewport))
    }
    update()
    window.addEventListener('resize', update)
    window.addEventListener('scroll', update, true)
    return () => {
      window.removeEventListener('resize', update)
      window.removeEventListener('scroll', update, true)
    }
  }, [anchor, box])
  return placement
}

/** A click or tap outside the popover and its anchor closes it. */
function useOutsideClose(
  anchor: RefObject<HTMLElement | null>,
  box: RefObject<HTMLElement | null>,
  onClose: () => void,
) {
  const close = useRef(onClose)
  close.current = onClose
  useEffect(() => {
    const onDown = (event: PointerEvent) => {
      const target = event.target as Node
      if (!anchor.current?.contains(target) && !box.current?.contains(target)) close.current()
    }
    document.addEventListener('pointerdown', onDown)
    return () => document.removeEventListener('pointerdown', onDown)
  }, [anchor, box])
}

type BoxAttributes = Pick<
  HTMLAttributes<HTMLDivElement>,
  'role' | 'tabIndex' | 'aria-label' | 'aria-activedescendant' | 'onKeyDown'
>

/**
 * A raised card under a button (or any anchor), the shell of the pickers' lists: drawn in a portal
 * at fixed position, so no scrolling container clips it; it opens under the anchor and flips above
 * it near the bottom edge, and as wide as the anchor (at least 176px). It takes the focus (the box,
 * or the first thing matching `focus`) once placed and gives it back to what had it when it
 * closes, unless `keepFocus.current` is set (a dialog opened meanwhile). Esc (the escape layer) or
 * a click outside closes it (`onClose`).
 */
export function Popover(
  props: BoxAttributes & {
    anchor: RefObject<HTMLElement | null>
    onClose: () => void
    children: ReactNode
    /** A selector inside the box that takes the focus; the box itself by default. */
    focus?: string
    /** The least width in pixels (the anchor's width, or 176, otherwise). */
    minWidth?: number
    keepFocus?: RefObject<boolean>
    boxRef?: RefObject<HTMLDivElement | null>
    'data-testid'?: string | undefined
  },
) {
  const { anchor, onClose, focus, keepFocus } = props
  const own = useRef<HTMLDivElement>(null)
  const box = props.boxRef ?? own
  const placement = usePlacement(anchor, box)
  const opener = useRef(document.activeElement)
  useEscapeLayer(onClose)
  useOutsideClose(anchor, box, onClose)
  // It is hidden until placed, and a hidden box cannot take the focus.
  const placed = placement !== null
  useEffect(() => {
    if (!placed) return
    const target = focus ? box.current?.querySelector<HTMLElement>(focus) : box.current
    target?.focus({ preventScroll: true })
  }, [placed, focus, box])
  useEffect(
    () => () => {
      if (!keepFocus?.current && opener.current instanceof HTMLElement) opener.current.focus()
    },
    [keepFocus],
  )
  const width = anchor.current?.offsetWidth ?? 0

  return createPortal(
    // biome-ignore lint/a11y/noStaticElementInteractions: a pick list owns the keyboard of what it holds
    // biome-ignore lint/a11y/useAriaPropsSupportedByRole: the role is given by the picker that uses it
    <div
      ref={box}
      role={props.role}
      tabIndex={props.tabIndex}
      aria-label={props['aria-label']}
      aria-activedescendant={props['aria-activedescendant']}
      data-testid={props['data-testid']}
      data-popover=""
      className="fixed z-30 overflow-y-auto rounded-lg border border-line-soft bg-raised p-1 shadow-float outline-none"
      style={{
        left: placement?.left ?? 0,
        top: placement?.top ?? 0,
        minWidth: Math.max(width, props.minWidth ?? MIN_WIDTH),
        maxWidth: window.innerWidth - 2 * MARGIN,
        maxHeight: placement?.maxHeight,
        visibility: placement ? 'visible' : 'hidden',
      }}
      onKeyDown={props.onKeyDown}
      // The list is drawn apart from the row it belongs to, but React sends its clicks there.
      onClick={(event) => event.stopPropagation()}
    >
      {props.children}
    </div>,
    document.body,
  )
}
