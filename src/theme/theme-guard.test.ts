import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { CATEGORY_COLORS } from './category-colors.ts'
import { contrast, deltaE, mix } from './colour-math.ts'
import { DEFAULT_THEME } from './theme.ts'

/*
 * The theme guard: whatever the colours of a theme file, these hold. It reads the CSS of this
 * folder (palette, roles, every `theme-*.css`), so a new theme file is checked without editing it.
 */

const dir = import.meta.dirname
const read = (name: string) => readFileSync(join(dir, name), 'utf8')
const palette = read('palette.css')
const roles = read('roles.css')
const themeFiles = readdirSync(dir).filter((f) => /^theme-.+\.css$/.test(f))

/** `--name: value;` pairs of a CSS text (a value may span lines and hold commas and parentheses). */
function declarations(css: string): Map<string, string> {
  const out = new Map<string, string>()
  for (const m of css.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/(--[\w-]+)\s*:\s*([^;{}]+);/g)) {
    out.set(m[1] ?? '', (m[2] ?? '').replace(/\s+/g, ' ').trim())
  }
  return out
}

const paletteValues = declarations(palette)
const categoryValues = declarations(read('category-colors.css'))
/** The roles a theme must define: everything registered before the derived `@theme inline` block. */
const roleNames = [...declarations(roles.split('@theme inline')[0] ?? '').keys()]

/** The colour a role has in a theme: follows `var()` to the palette and mixes `color-mix` roles. */
function resolve(theme: Map<string, string>, name: string): string {
  const value = theme.get(name) ?? paletteValues.get(name)
  if (value === undefined) throw new Error(`${name} is not defined`)
  const ref = /^var\((--[\w-]+)\)$/.exec(value)
  if (ref) return resolve(theme, ref[1] ?? '')
  const blend = /^color-mix\(in srgb, var\((--[\w-]+)\) (\d+)%, var\((--[\w-]+)\)\)$/.exec(value)
  if (blend) {
    return mix(resolve(theme, blend[1] ?? ''), Number(blend[2]), resolve(theme, blend[3] ?? ''))
  }
  return value
}

const loadTheme = (file: string) => declarations(read(file))
const colour = (theme: Map<string, string>, role: string) => resolve(theme, `--color-${role}`)

const PILLS = ['todo', 'progress', 'monitor', 'done', 'blocked'] as const
const MIN_CONTRAST = 4.5
/** CIEDE2000 between the accent and a Stream colour or Done; the old terracotta/moss pair was 0. */
const MIN_ACCENT_DISTANCE = 7

describe('roles.css', () => {
  it('keeps the shadows out of @theme (Tailwind would copy their placeholder into the utilities) and reads them in an @utility', () => {
    const themeBlocks = [
      ...roles.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/@theme[^{]*\{[^}]*\}/g),
    ]
      .map((m) => m[0])
      .join('\n')
    expect(themeBlocks).not.toMatch(/--shadow-/)
    for (const name of roleNames.filter((n) => n.startsWith('--shadow-'))) {
      expect(roles, name).toContain(`@utility ${name.slice(2)} {\n  box-shadow: var(${name});`)
    }
  })

  it('never reads @theme inline category variables from components.css (Tailwind inlines them only into utilities)', () => {
    const inlineVars = [...declarations(roles.split('@theme inline')[1] ?? '').keys()]
    const componentsCss = read('../css/components.css')
    for (const name of inlineVars) {
      expect(componentsCss, `components.css must not read var(${name})`).not.toContain(
        `var(${name})`,
      )
    }
  })
})

describe.each(themeFiles)('theme file %s', (file) => {
  const theme = loadTheme(file)
  const name = file.replace(/^theme-|\.css$/g, '')

  it('selects itself with data-theme and defines every role, and only roles', () => {
    expect(read(file)).toContain(`[data-theme="${name}"]`)
    expect(roleNames.filter((role) => !theme.has(role))).toEqual([])
    expect([...theme.keys()].filter((key) => !roleNames.includes(key))).toEqual([])
  })

  it('defines the depth roles and the fading rule of the Today page', () => {
    for (const role of [
      'shadow-card',
      'shadow-raised',
      'shadow-float',
      'shadow-sunken',
      'shadow-tile',
      'shadow-done',
    ]) {
      expect(theme.get(`--${role}`), role).toBeTruthy()
    }
    for (const role of ['shadow-now', 'shadow-lift']) {
      expect(theme.get(`--${role}`), role).not.toBe('none')
    }
    expect(theme.get('--divider')).toMatch(/^linear-gradient\(90deg,/)
  })

  it('binds roles to the palette and writes no colour of its own', () => {
    for (const value of theme.values()) {
      expect(value).not.toMatch(/#[0-9a-f]{3,8}\b/i)
      expect(value).not.toMatch(/\b(?:rgba?|hsla?)\((?!var\()/)
      for (const [, ref] of value.matchAll(/var\((--palette-[\w-]+)\)/g)) {
        expect(paletteValues.has(ref ?? ''), `${ref} is in the palette`).toBe(true)
      }
    }
  })

  it('keeps pill inks, on-accent and text readable (4.5:1)', () => {
    const pairs: [string, string][] = [
      ...PILLS.map((p): [string, string] => [`pill-${p}-ink`, `pill-${p}`]),
      ['on-accent', 'accent'],
      ['on-accent', 'accent-hover'],
      ['ink', 'surface'],
      ['ink', 'background'],
      ['ink', 'raised'],
      ['ink', 'accent-soft'],
      ['ink', 'pill-progress'],
      ['ink', 'host-wash'],
      ['ink', 'optional-wash'],
      ['past', 'optional-wash'],
      ['ink2', 'surface'],
      ['ink2', 'sunken'],
      ['past', 'surface'],
      ['accent', 'surface'],
      ['blocked', 'surface'],
      ['recheck', 'surface'],
      ['done', 'surface'],
      ['warm', 'surface'],
      ['tertiary', 'surface'],
      ['ink', 'tertiary-soft'],
    ]
    for (const [fg, bg] of pairs) {
      const ratio = contrast(colour(theme, fg), colour(theme, bg))
      expect(ratio, `${fg} on ${bg}`).toBeGreaterThanOrEqual(MIN_CONTRAST)
    }
  })

  it('keeps category chip text and borders readable (4.5:1) for every category colour', () => {
    const derived = declarations(roles.split('@theme inline')[1] ?? '')
    const strokeDecl = derived.get('--color-category-stroke') ?? ''
    const tintDecl = derived.get('--color-category-tint') ?? ''
    const strokeMatch =
      /^color-mix\(in srgb, var\(--category\) (\d+)%, var\((--[\w-]+)\)\)$/.exec(strokeDecl)
    const tintMatch =
      /^color-mix\(in srgb, var\(--category\) (\d+)%, var\((--[\w-]+)\)\)$/.exec(tintDecl)
    expect(strokeMatch, '--color-category-stroke is a color-mix of --category').toBeTruthy()
    expect(tintMatch, '--color-category-tint is a color-mix of --category').toBeTruthy()

    const ink = colour(theme, 'ink')
    const surface = colour(theme, 'surface')
    const background = colour(theme, 'background')
    const strokeMixWith = resolve(theme, strokeMatch?.[2] ?? '')
    const strokePct = Number(strokeMatch?.[1] ?? 0)
    const tintMixWith = resolve(theme, tintMatch?.[2] ?? '')
    const tintPct = Number(tintMatch?.[1] ?? 0)

    for (const c of CATEGORY_COLORS) {
      const hex = categoryValues.get(`--color-category-${c}`) ?? ''
      const stroke = mix(hex, strokePct, strokeMixWith)
      const tint = mix(hex, tintPct, tintMixWith)
      expect(contrast(stroke, surface), `${c} stroke on surface`).toBeGreaterThanOrEqual(
        MIN_CONTRAST,
      )
      expect(contrast(stroke, background), `${c} stroke on background`).toBeGreaterThanOrEqual(
        MIN_CONTRAST,
      )
      expect(contrast(ink, tint), `ink on ${c} tint`).toBeGreaterThanOrEqual(MIN_CONTRAST)
    }
  })

  it('keeps the accent clearly apart from every Stream colour and from Done', () => {
    const accent = colour(theme, 'accent')
    const others = [
      ...CATEGORY_COLORS.map((c) => [c, categoryValues.get(`--color-category-${c}`)]),
      ['done', colour(theme, 'done')],
    ]
    for (const [other, hex] of others) {
      expect(deltaE(accent, hex ?? ''), `accent vs ${other}`).toBeGreaterThanOrEqual(
        MIN_ACCENT_DISTANCE,
      )
    }
  })
})

describe('theme files as a set', () => {
  it('has one theme file for the default theme', () => {
    expect(themeFiles).toContain(`theme-${DEFAULT_THEME}.css`)
  })

  it('imports every theme file once from the stylesheet of the design system', () => {
    const styles = read('../ui.css')
    for (const file of themeFiles) expect(styles).toContain(`@import "./theme/${file}";`)
  })

  it('writes the palette and the Stream colours as hex, and nothing else does', () => {
    for (const value of paletteValues.values()) {
      expect(value).toMatch(/^(#[0-9a-f]{6}|\d+ \d+ \d+)$/)
    }
    expect(roles).not.toMatch(/#[0-9a-f]{3,8}\b/i)
  })

  it('catches an accent equal to a Stream colour (the guard would fail)', () => {
    const moss = categoryValues.get('--color-category-moss') ?? ''
    expect(deltaE(moss, moss)).toBeLessThan(MIN_ACCENT_DISTANCE)
  })
})
