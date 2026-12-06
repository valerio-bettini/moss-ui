import { describe, expect, it } from 'vitest'
import { axisSplit, resolveDot } from './timeline-config.ts'

describe('resolveDot', () => {
  const config = {
    dots: { default: { relief: true, tone: 'ink' as const }, over: { tone: 'quiet' as const } },
  }

  it('is the default kind when a row names none or an unknown one', () => {
    expect(resolveDot(config)).toEqual({ relief: true, tone: 'ink' })
    expect(resolveDot(config, 'nobody-defined-this')).toEqual({ relief: true, tone: 'ink' })
  })

  it('puts a named kind over the default', () => {
    expect(resolveDot(config, 'over')).toEqual({ relief: true, tone: 'quiet' })
  })

  it('puts a dot described on the spot over the default', () => {
    expect(resolveDot(config, { icon: 'done' })).toEqual({
      relief: true,
      tone: 'ink',
      icon: 'done',
    })
  })

  it('is empty without any configuration', () => {
    expect(resolveDot({})).toEqual({})
  })
})

describe('axisSplit', () => {
  const rows = (...over: boolean[]) => over.map((o, i) => ({ center: 20 + i * 60, over: o }))

  it('stops at the dot of the first row that is not over', () => {
    expect(axisSplit(rows(true, true, false, false), 300)).toBe(140)
  })

  it('is the start when nothing is over: the line is all ahead', () => {
    expect(axisSplit(rows(false, false), 300)).toBe(20)
  })

  it('is the whole length when every row is over, or there is no row', () => {
    expect(axisSplit(rows(true, true), 300)).toBe(300)
    expect(axisSplit([], 300)).toBe(300)
  })

  it('does not look past the first row that is not over', () => {
    expect(axisSplit(rows(true, false, true), 300)).toBe(80)
  })
})
