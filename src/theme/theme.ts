/** The theme in use: the name of a `theme-<name>.css` file, set as `data-theme` on the root. */
export const DEFAULT_THEME = 'moss-clay'

/** Selects a theme; `index.html` already carries the default, so the first paint is right. */
export function applyTheme(name: string, root: HTMLElement = document.documentElement): void {
  root.dataset.theme = name
}
