// Framework-free timer behind the confirm button: it fires once after the duration unless it
// is disarmed first. The scheduler is injectable so tests can use fake timers.

export interface Scheduler {
  setTimeout(fn: () => void, ms: number): unknown
  clearTimeout(handle: unknown): void
}

const realScheduler: Scheduler = {
  setTimeout: (fn, ms) => setTimeout(fn, ms),
  clearTimeout: (handle) => clearTimeout(handle as ReturnType<typeof setTimeout>),
}

export interface ArmTimer {
  /** Starts (or restarts) the countdown. */
  arm(): void
  /** Stops the countdown without firing. */
  disarm(): void
  readonly armed: boolean
}

export function createArmTimer(
  durationMs: number,
  onExpire: () => void,
  scheduler: Scheduler = realScheduler,
): ArmTimer {
  let handle: unknown = null
  const timer: ArmTimer = {
    arm() {
      timer.disarm()
      handle = scheduler.setTimeout(() => {
        handle = null
        onExpire()
      }, durationMs)
    },
    disarm() {
      if (handle !== null) scheduler.clearTimeout(handle)
      handle = null
    },
    get armed() {
      return handle !== null
    },
  }
  return timer
}

/** Reads a CSS time such as "5000ms" or "5s" into milliseconds; NaN when it is not a time. */
export function parseCssTime(value: string): number {
  const text = value.trim()
  if (text.endsWith('ms')) return Number.parseFloat(text)
  if (text.endsWith('s')) return Number.parseFloat(text) * 1000
  return Number.NaN
}
