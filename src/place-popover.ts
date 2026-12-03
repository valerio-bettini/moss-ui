/** Where a popover goes, from its anchor, its size and the window. */
export interface Rect {
  left: number
  top: number
  width: number
  height: number
}

export interface Placement {
  left: number
  top: number
  /** What fits in the room left, so a long list scrolls instead of leaving the screen. */
  maxHeight: number
  above: boolean
}

export const POPOVER_GAP = 4
export const POPOVER_MARGIN = 8

/**
 * Where a popover goes: under the anchor, flipped above it when there is not enough room below
 * and more above, and kept inside the viewport sideways (a narrow column pushes it left).
 */
export function placePopover(
  anchor: Rect,
  size: { width: number; height: number },
  viewport: { width: number; height: number },
): Placement {
  const below = viewport.height - (anchor.top + anchor.height) - POPOVER_GAP - POPOVER_MARGIN
  const above = anchor.top - POPOVER_GAP - POPOVER_MARGIN
  const flip = size.height > below && above > below
  const room = Math.max(flip ? above : below, 0)
  const height = Math.min(size.height, room)
  const left = Math.min(anchor.left, viewport.width - size.width - POPOVER_MARGIN)
  return {
    left: Math.max(left, POPOVER_MARGIN),
    top: flip ? anchor.top - POPOVER_GAP - height : anchor.top + anchor.height + POPOVER_GAP,
    maxHeight: room,
    above: flip,
  }
}
