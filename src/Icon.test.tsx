import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { ICON_NAMES, Icon } from './Icon.tsx'

const html = (props: Parameters<typeof Icon>[0]) => renderToStaticMarkup(createElement(Icon, props))

describe('Icon (AD-26)', () => {
  it('resolves every semantic name to an svg', () => {
    for (const name of ICON_NAMES) expect(html({ name })).toMatch(/^<svg\b/)
  })

  it('is decorative and takes its colour from the text', () => {
    const markup = html({ name: 'add' })
    expect(markup).toContain('aria-hidden="true"')
    expect(markup).toContain('stroke="currentColor"')
  })

  it('takes its measures from the theme through the icon classes', () => {
    expect(html({ name: 'add' })).toMatch(/<svg[^>]*class="[^"]*\bicon\b/)
    expect(html({ name: 'helm', size: 'logo' })).toMatch(/class="[^"]*\bicon-logo\b/)
  })

  it('uses the secondary colour by default and the accent on request', () => {
    expect(html({ name: 'add' })).toContain('text-ink2')
    expect(html({ name: 'add', tone: 'accent' })).toContain('text-accent')
  })

  it('has no name outside the list (a compile-time error, a failure at run time)', () => {
    // @ts-expect-error not in the closed list
    expect(() => html({ name: 'sparkles' })).toThrow()
  })
})
