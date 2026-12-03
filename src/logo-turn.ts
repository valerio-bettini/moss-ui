import { useSyncExternalStore } from 'react'

// The wheel of the logo turns an eighth of a turn at each step of the work (a card moved on the
// Board): the number of steps so far, so the wheel only ever turns the same way and never snaps back.
let steps = 0
const listeners = new Set<() => void>()

/** The wheel of the logo takes one more step. */
export function turnLogo() {
  steps += 1
  for (const listener of listeners) listener()
}

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

/** How many steps the wheel has taken since the page opened. */
export const useLogoSteps = () => useSyncExternalStore(subscribe, () => steps)
