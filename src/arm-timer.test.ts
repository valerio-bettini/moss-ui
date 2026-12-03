import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createArmTimer, parseCssTime } from './arm-timer.ts'

beforeEach(() => vi.useFakeTimers())
afterEach(() => vi.useRealTimers())

describe('createArmTimer', () => {
  it('fires once after the duration', () => {
    const onExpire = vi.fn()
    const timer = createArmTimer(5000, onExpire)
    timer.arm()
    expect(timer.armed).toBe(true)
    vi.advanceTimersByTime(4999)
    expect(onExpire).not.toHaveBeenCalled()
    vi.advanceTimersByTime(1)
    expect(onExpire).toHaveBeenCalledOnce()
    expect(timer.armed).toBe(false)
    vi.advanceTimersByTime(10_000)
    expect(onExpire).toHaveBeenCalledOnce()
  })

  it('does not fire when disarmed first', () => {
    const onExpire = vi.fn()
    const timer = createArmTimer(5000, onExpire)
    timer.arm()
    vi.advanceTimersByTime(2000)
    timer.disarm()
    vi.advanceTimersByTime(10_000)
    expect(onExpire).not.toHaveBeenCalled()
    expect(timer.armed).toBe(false)
  })

  it('restarts the countdown when armed again', () => {
    const onExpire = vi.fn()
    const timer = createArmTimer(5000, onExpire)
    timer.arm()
    vi.advanceTimersByTime(4000)
    timer.arm()
    vi.advanceTimersByTime(4000)
    expect(onExpire).not.toHaveBeenCalled()
    vi.advanceTimersByTime(1000)
    expect(onExpire).toHaveBeenCalledOnce()
  })
})

describe('parseCssTime', () => {
  it('reads milliseconds and seconds', () => {
    expect(parseCssTime(' 5000ms')).toBe(5000)
    expect(parseCssTime('5s')).toBe(5000)
    expect(parseCssTime('')).toBeNaN()
  })
})
