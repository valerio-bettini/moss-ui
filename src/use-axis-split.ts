import { type RefObject, useLayoutEffect } from 'react'
import { type SplitRow, axisSplit } from './timeline-config.ts'

/** The rows of a timeline with the middle of each dot, measured from the top of the list. */
function measureRows(list: HTMLElement): SplitRow[] {
  const top = list.getBoundingClientRect().top
  return [...list.querySelectorAll<HTMLElement>(':scope > .timeline-item')].map((item) => {
    const box = (item.querySelector('.timeline-marker > *') ?? item).getBoundingClientRect()
    return { center: box.top + box.height / 2 - top, over: item.dataset.over === 'true' }
  })
}

/**
 * Tells the CSS where the axis stops being "behind us" (`--timeline-split`, from the top of the
 * list), after every render and whenever the list changes size. It writes the style itself and
 * never renders again. Only runs when `enabled` (the axis is in `progress` mode).
 */
export function useAxisSplit(list: RefObject<HTMLElement | null>, enabled: boolean) {
  useLayoutEffect(() => {
    const element = list.current
    if (!enabled || !element) return
    const place = () =>
      element.style.setProperty(
        '--timeline-split',
        `${axisSplit(measureRows(element), element.offsetHeight)}px`,
      )
    place()
    const watcher = new ResizeObserver(place)
    watcher.observe(element)
    return () => watcher.disconnect()
  })
}
