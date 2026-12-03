// The rules of the searchable select (`SearchSelect`), pure so they can be tested without a page.
import { type NavKey, moveIndex } from './list-nav.ts'

export interface SelectOption {
  value: string
  label: string
}

/** One row of the list: an option, or the row that clears the choice (value null). */
export interface SelectEntry {
  value: string | null
  label: string
}

/** Case, underscores and slashes do not matter: "new york" finds "America/New_York". */
const plain = (text: string) => text.toLowerCase().replaceAll(/[_/]/g, ' ')

/** The options whose label holds every word typed (any order); all of them for an empty search. */
export function filterOptions(options: readonly SelectOption[], query: string): SelectOption[] {
  const words = plain(query).split(/\s+/).filter(Boolean)
  if (words.length === 0) return [...options]
  return options.filter((option) => {
    const label = plain(option.label)
    return words.every((word) => label.includes(word))
  })
}

/** The rows for a search: the "clear" row first (only for an empty search, when offered), then the matches. */
export function selectEntries(
  options: readonly SelectOption[],
  query: string,
  clearLabel: string | undefined,
): SelectEntry[] {
  const rows: SelectEntry[] = filterOptions(options, query)
  return clearLabel !== undefined && query.trim() === ''
    ? [{ value: null, label: clearLabel }, ...rows]
    : rows
}

/** The row to start on: the chosen one, else the first. */
export function startIndex(entries: readonly SelectEntry[], value: string | null): number {
  const found = entries.findIndex((entry) => entry.value === value)
  return Math.max(found, 0)
}

/** The row after a navigation key, kept inside the list (-1 stays for an empty list). */
export function stepIndex(active: number, key: NavKey, count: number): number {
  return count === 0 ? -1 : moveIndex(Math.max(active, 0), key, count)
}
