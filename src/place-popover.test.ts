import { describe, expect, it } from 'vitest'
import { placePopover } from './place-popover.ts'

describe('placePopover', () => {
  const viewport = { width: 1000, height: 700 }
  const size = { width: 200, height: 160 }

  it('goes under the anchor, left edges aligned', () => {
    const place = placePopover({ left: 100, top: 100, width: 30, height: 30 }, size, viewport)
    expect(place).toMatchObject({ left: 100, top: 134, above: false })
  })

  it('flips above the anchor near the bottom edge', () => {
    const place = placePopover({ left: 100, top: 650, width: 30, height: 30 }, size, viewport)
    expect(place.above).toBe(true)
    expect(place.top).toBe(650 - 4 - 160)
  })

  it('stays below when it fits better there, and shrinks to the room left', () => {
    const place = placePopover({ left: 100, top: 60, width: 30, height: 30 }, size, {
      width: 1000,
      height: 220,
    })
    expect(place.above).toBe(false)
    expect(place.maxHeight).toBe(220 - 90 - 4 - 8)
  })

  it('is pushed back inside a narrow viewport', () => {
    const place = placePopover({ left: 300, top: 100, width: 30, height: 30 }, size, {
      width: 340,
      height: 700,
    })
    expect(place.left).toBe(340 - 200 - 8)
    expect(placePopover({ left: 0, top: 0, width: 5, height: 5 }, size, viewport).left).toBe(8)
  })
})
