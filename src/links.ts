import type { MouseEvent } from 'react'

/** A plain left click navigates inside the app; a modified click keeps the browser's behaviour. */
export function isPlainClick(event: MouseEvent): boolean {
  return event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey
}
