import { describe, expect, it } from 'vitest'
import { extendTypeAhead, moveIndex, typeAheadIndex } from './list-nav.ts'

describe('moveIndex', () => {
  it('moves by one and stops at both ends', () => {
    expect(moveIndex(1, 'ArrowDown', 4)).toBe(2)
    expect(moveIndex(3, 'ArrowDown', 4)).toBe(3)
    expect(moveIndex(0, 'ArrowUp', 4)).toBe(0)
    expect(moveIndex(2, 'Home', 4)).toBe(0)
    expect(moveIndex(1, 'End', 4)).toBe(3)
  })
})

describe('type-ahead', () => {
  const labels = ['No Stream', 'Hiring', 'Hosting', 'Platform', '+ New stream']

  it('finds the first label that starts with the letters, ignoring case', () => {
    expect(typeAheadIndex(labels, 'p', 0)).toBe(3)
    expect(typeAheadIndex(labels, 'ho', 0)).toBe(2)
    expect(typeAheadIndex(labels, 'zz', 0)).toBe(-1)
  })

  it('walks through the matches of one repeated letter, wrapping round', () => {
    expect(typeAheadIndex(labels, 'h', 0)).toBe(1)
    expect(typeAheadIndex(labels, 'h', 1)).toBe(2)
    expect(typeAheadIndex(labels, 'h', 2)).toBe(1)
  })

  it('keeps the row for more letters while it still matches', () => {
    expect(typeAheadIndex(labels, 'hi', 1)).toBe(1)
  })

  it('adds letters typed together and forgets them after a pause', () => {
    const first = extendTypeAhead({ text: '', at: 0 }, 'H', 1000)
    const second = extendTypeAhead(first, 'o', 1200)
    expect(second.text).toBe('ho')
    expect(extendTypeAhead(second, 'p', 3000).text).toBe('p')
  })
})
