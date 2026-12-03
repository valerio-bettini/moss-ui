import type { MouseEvent } from 'react'
import { describe, expect, it } from 'vitest'
import { isPlainClick } from './links.ts'

const click = (extra: Partial<MouseEvent> = {}) =>
  isPlainClick({
    button: 0,
    metaKey: false,
    ctrlKey: false,
    shiftKey: false,
    altKey: false,
    ...extra,
  } as MouseEvent)

describe('isPlainClick', () => {
  it('is true only for a left click without a modifier', () => {
    expect(click()).toBe(true)
    expect(click({ button: 1 })).toBe(false)
    for (const key of ['metaKey', 'ctrlKey', 'shiftKey', 'altKey'] as const) {
      expect(click({ [key]: true })).toBe(false)
    }
  })
})
