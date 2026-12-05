/** Built-in themes: each matches a `theme-<name>.css` file, set as `data-theme` on the root. */
export const THEMES = ['moss-clay', 'moss-clay-dark'] as const
export type ThemeName = (typeof THEMES)[number]

/** The default light theme. */
export const DEFAULT_THEME: ThemeName = 'moss-clay'

/** The default dark theme. */
export const DARK_THEME: ThemeName = 'moss-clay-dark'

const DARK_MEDIA_QUERY = '(prefers-color-scheme: dark)'

/** Selects a theme; `index.html` already carries the default, so the first paint is right. */
export function applyTheme(name: string, root: HTMLElement = document.documentElement): void {
  root.dataset.theme = name
}

/** Picks the light or dark theme from the OS preference (falls back to `light` without `matchMedia`). */
export function systemTheme(
  light: string = DEFAULT_THEME,
  dark: string = DARK_THEME,
  matchMedia: typeof window.matchMedia | undefined = typeof window !== 'undefined'
    ? window.matchMedia?.bind(window)
    : undefined,
): string {
  return matchMedia?.(DARK_MEDIA_QUERY).matches ? dark : light
}

/**
 * Applies the theme matching the OS preference now and whenever it changes; returns a cleanup
 * function to stop listening.
 */
export function followSystemTheme(
  options: {
    light?: string
    dark?: string
    root?: HTMLElement
    matchMedia?: typeof window.matchMedia
  } = {},
): () => void {
  const light = options.light ?? DEFAULT_THEME
  const dark = options.dark ?? DARK_THEME
  const root = options.root ?? document.documentElement
  const mm =
    options.matchMedia ??
    (typeof window !== 'undefined' ? window.matchMedia?.bind(window) : undefined)
  if (!mm) {
    applyTheme(light, root)
    return () => {}
  }
  const media = mm(DARK_MEDIA_QUERY)
  const sync = (isDark: boolean) => applyTheme(isDark ? dark : light, root)
  sync(media.matches)
  const onChange = (event: MediaQueryListEvent) => sync(event.matches)
  media.addEventListener('change', onChange)
  return () => media.removeEventListener('change', onChange)
}
