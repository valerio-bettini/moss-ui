/** Who drives the page: the keyboard (a key was pressed) or the pointer (it moved or clicked). */
export type InputModality = 'keyboard' | 'pointer'

export interface ModalityEvent {
  type: string
  key?: string
  screenX?: number
  screenY?: number
}

const MODIFIERS = new Set(['Shift', 'Control', 'Alt', 'Meta'])

/**
 * The modality after an event: any key but a bare modifier hands the page to the keyboard; a click,
 * or a pointer that really moved (`last` is where it was, so the move a scroll fakes under a still
 * pointer does not count), hands it back. The theme draws the selection ring and the keyboard-selected
 * row's actions only for `keyboard` (`data-input` on the root).
 */
export function nextModality(
  current: InputModality,
  event: ModalityEvent,
  last: { x: number; y: number },
): InputModality {
  if (event.type === 'keydown') return event.key && MODIFIERS.has(event.key) ? current : 'keyboard'
  if (event.type === 'pointerdown') return 'pointer'
  const moved = event.screenX !== last.x || event.screenY !== last.y
  last.x = event.screenX ?? last.x
  last.y = event.screenY ?? last.y
  return moved ? 'pointer' : current
}

/** Keeps `data-input` on the root in step with the events; returns the way to stop. */
export function trackInputModality(
  root: HTMLElement = document.documentElement,
  target: Window = window,
): () => void {
  const last = { x: -1, y: -1 }
  root.dataset.input = 'pointer'
  const onEvent = (event: Event) => {
    const current = root.dataset.input === 'keyboard' ? 'keyboard' : 'pointer'
    root.dataset.input = nextModality(current, event as unknown as ModalityEvent, last)
  }
  const types = ['keydown', 'pointerdown', 'pointermove'] as const
  for (const type of types) target.addEventListener(type, onEvent, true)
  return () => {
    for (const type of types) target.removeEventListener(type, onEvent, true)
  }
}
