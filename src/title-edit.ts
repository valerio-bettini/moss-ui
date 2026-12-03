/**
 * What to save when an edited title is left: the trimmed text when it is new, and nothing when it
 * is empty (the old title comes back) or has not changed.
 */
export function titleToSave(draft: string, current: string): string | null {
  const next = draft.trim()
  return next && next !== current ? next : null
}
