/** The keys that move through a list of rows. */
export type NavKey = 'ArrowDown' | 'ArrowUp' | 'Home' | 'End'

export const isNavKey = (key: string): key is NavKey =>
  key === 'ArrowDown' || key === 'ArrowUp' || key === 'Home' || key === 'End'

/** The row after a navigation key: it stops at both ends (no wrap). */
export function moveIndex(index: number, key: NavKey, count: number): number {
  if (key === 'Home') return 0
  if (key === 'End') return count - 1
  return Math.min(count - 1, Math.max(0, index + (key === 'ArrowDown' ? 1 : -1)))
}

/** Letters typed in a row, forgotten after a pause. */
export interface TypeAhead {
  text: string
  at: number
}

export const TYPE_AHEAD_MS = 700

export function extendTypeAhead(prev: TypeAhead, char: string, now: number): TypeAhead {
  const text = now - prev.at > TYPE_AHEAD_MS ? char : prev.text + char
  return { text: text.toLowerCase(), at: now }
}

/**
 * The row to move to for the letters typed so far: the first label that starts with them, from the
 * row after `from` for one letter (repeating a letter walks through its matches) and from `from`
 * itself for more. -1 when none matches.
 */
export function typeAheadIndex(labels: string[], typed: string, from: number): number {
  const start = typed.length === 1 ? from + 1 : from
  for (let step = 0; step < labels.length; step++) {
    const index = (start + step + labels.length) % labels.length
    if (labels[index]?.toLowerCase().startsWith(typed)) return index
  }
  return -1
}
