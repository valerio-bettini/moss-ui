import { describe, expect, it } from 'vitest'
import { contrast, deltaE, mix, parseHex } from './colour-math.ts'

describe('colour maths', () => {
  it('reads #rrggbb and refuses anything else', () => {
    expect(parseHex('#2d5a4a')).toEqual([45, 90, 74])
    expect(() => parseHex('#fff')).toThrow()
  })

  it('gives the WCAG contrast of black on white and of a colour on itself', () => {
    expect(contrast('#000000', '#ffffff')).toBeCloseTo(21, 5)
    expect(contrast('#2d5a4a', '#2d5a4a')).toBe(1)
  })

  it('mixes like color-mix in sRGB', () => {
    expect(mix('#000000', 25, '#ffffff')).toBe('#bfbfbf')
  })

  it('measures CIEDE2000: zero for the same colour, symmetric, 100 from black to white', () => {
    expect(deltaE('#ffffff', '#ffffff')).toBe(0)
    expect(deltaE('#000000', '#ffffff')).toBeCloseTo(100, 0)
    expect(deltaE('#3f6b4a', '#2d5a4a')).toBeCloseTo(8.1, 1)
    expect(deltaE('#2d5a4a', '#3f6b4a')).toBeCloseTo(deltaE('#3f6b4a', '#2d5a4a'), 6)
  })
})
