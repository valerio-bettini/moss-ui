import { describe, expect, it } from 'vitest'
import { DARK_THEME, DEFAULT_THEME, THEMES, applyTheme, followSystemTheme, systemTheme } from './theme.ts'

function fakeRoot(): HTMLElement {
  return { dataset: {} } as unknown as HTMLElement
}

function fakeMatchMedia(initialDark: boolean) {
  let matches = initialDark
  const listeners = new Set<(event: MediaQueryListEvent) => void>()
  const media = {
    get matches() {
      return matches
    },
    addEventListener(_type: string, listener: (event: MediaQueryListEvent) => void) {
      listeners.add(listener)
    },
    removeEventListener(_type: string, listener: (event: MediaQueryListEvent) => void) {
      listeners.delete(listener)
    },
  } as unknown as MediaQueryList

  return {
    matchMedia: (() => media) as unknown as typeof window.matchMedia,
    setDark(next: boolean) {
      matches = next
      for (const listener of listeners) {
        listener({ matches: next } as MediaQueryListEvent)
      }
    },
    listenerCount: () => listeners.size,
  }
}

describe('theme helpers', () => {
  it('lists both built-in themes', () => {
    expect(THEMES).toContain(DEFAULT_THEME)
    expect(THEMES).toContain(DARK_THEME)
  })

  it('applyTheme sets data-theme on the root element', () => {
    const root = fakeRoot()
    applyTheme(DARK_THEME, root)
    expect(root.dataset.theme).toBe(DARK_THEME)
  })

  it('systemTheme returns light or dark according to prefers-color-scheme', () => {
    expect(systemTheme(DEFAULT_THEME, DARK_THEME, fakeMatchMedia(false).matchMedia)).toBe(DEFAULT_THEME)
    expect(systemTheme(DEFAULT_THEME, DARK_THEME, fakeMatchMedia(true).matchMedia)).toBe(DARK_THEME)
    expect(systemTheme(DEFAULT_THEME, DARK_THEME, undefined)).toBe(DEFAULT_THEME)
  })

  it('followSystemTheme syncs immediately, reacts to changes, and cleans up', () => {
    const root = fakeRoot()
    const env = fakeMatchMedia(false)
    const stop = followSystemTheme({ root, matchMedia: env.matchMedia })

    expect(root.dataset.theme).toBe(DEFAULT_THEME)
    expect(env.listenerCount()).toBe(1)

    env.setDark(true)
    expect(root.dataset.theme).toBe(DARK_THEME)

    env.setDark(false)
    expect(root.dataset.theme).toBe(DEFAULT_THEME)

    stop()
    expect(env.listenerCount()).toBe(0)
    env.setDark(true)
    expect(root.dataset.theme).toBe(DEFAULT_THEME)
  })
})
