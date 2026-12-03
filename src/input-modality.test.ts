import { describe, expect, it } from 'vitest'
import { nextModality } from './input-modality.ts'

const at = (x: number, y: number) => ({ type: 'pointermove', screenX: x, screenY: y })

describe('nextModality', () => {
  it('hands the page to the keyboard on a key', () => {
    expect(nextModality('pointer', { type: 'keydown', key: 'j' }, { x: 0, y: 0 })).toBe('keyboard')
  })

  it('ignores a bare modifier key', () => {
    expect(nextModality('pointer', { type: 'keydown', key: 'Meta' }, { x: 0, y: 0 })).toBe(
      'pointer',
    )
    expect(nextModality('keyboard', { type: 'keydown', key: 'Shift' }, { x: 0, y: 0 })).toBe(
      'keyboard',
    )
  })

  it('gives it back to the pointer on a click', () => {
    expect(nextModality('keyboard', { type: 'pointerdown' }, { x: 0, y: 0 })).toBe('pointer')
  })

  it('gives it back when the pointer really moves, not when it only reports the same place', () => {
    const last = { x: 5, y: 5 }
    expect(nextModality('keyboard', at(5, 5), last)).toBe('keyboard')
    expect(nextModality('keyboard', at(9, 5), last)).toBe('pointer')
    expect(last).toEqual({ x: 9, y: 5 })
  })
})
