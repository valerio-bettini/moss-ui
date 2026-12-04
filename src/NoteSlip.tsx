import { type ReactNode, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { categoryStyle } from './category-color.ts'
import { cx } from './cx.ts'
import { useEscapeLayer } from './layers.ts'
import { type Placement, placePopover } from './place-popover.ts'
import { type CategoryColor, isCategoryColor } from './theme/category-colors.ts'

/**
 * A small paper slip pinned with a domed iron rivet and ruled lines for a short description or
 * reference note: anchored to an element in a portal, placed under it (or above when there is no
 * room), with a category-coloured edge on the left and a double rule under its serif title. Esc
 * (the escape layer) or a click outside closes it (`onClose`).
 */
export function NoteSlip({
  anchor,
  color,
  eyebrow,
  title,
  children,
  onClose,
  className,
  'data-testid': testId,
}: {
  anchor: HTMLElement | null
  color?: CategoryColor | string | null | undefined
  eyebrow?: string | undefined
  title: string
  children: ReactNode
  onClose: () => void
  className?: string | undefined
  'data-testid'?: string | undefined
}) {
  const boxRef = useRef<HTMLDivElement>(null)
  const [placement, setPlacement] = useState<Placement | null>(null)
  const closeRef = useRef(onClose)
  closeRef.current = onClose

  useEscapeLayer(onClose, anchor !== null)

  useLayoutEffect(() => {
    if (!anchor) return
    const update = () => {
      if (!boxRef.current) return
      const rect = anchor.getBoundingClientRect()
      const size = { width: boxRef.current.offsetWidth, height: boxRef.current.scrollHeight }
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
  }, [anchor])

  useEffect(() => {
    if (!anchor) return
    const onDown = (event: PointerEvent) => {
      const target = event.target as Node
      if (!anchor.contains(target) && !boxRef.current?.contains(target)) {
        closeRef.current()
      }
    }
    document.addEventListener('pointerdown', onDown)
    return () => document.removeEventListener('pointerdown', onDown)
  }, [anchor])

  if (!anchor) return null

  const validColor = isCategoryColor(color) ? color : null
  const tint = categoryStyle(validColor)

  return createPortal(
    <div
      ref={boxRef}
      role="dialog"
      aria-label={title}
      data-testid={testId}
      data-note-slip=""
      className={cx('note-slip', className)}
      style={{
        ...tint,
        left: placement?.left ?? 0,
        top: placement?.top ?? 0,
        visibility: placement ? 'visible' : 'hidden',
      }}
      onClick={(event) => event.stopPropagation()}
    >
      <span aria-hidden="true" className="note-slip-rivet" />
      <div className="note-slip-head">
        {eyebrow && <div className="note-slip-eyebrow">{eyebrow}</div>}
        <div className="note-slip-title">{title}</div>
      </div>
      <div className="note-slip-ruled">
        <div className="note-slip-body">{children}</div>
      </div>
    </div>,
    document.body,
  )
}
