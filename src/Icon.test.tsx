import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { Calendar, Target } from 'lucide-react'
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
    expect(html({ name: 'add', size: 'logo' })).toMatch(/class="[^"]*\bicon-logo\b/)
  })

  it('uses the secondary colour by default and the accent on request', () => {
    expect(html({ name: 'add' })).toContain('text-ink2')
    expect(html({ name: 'add', tone: 'accent' })).toContain('text-accent')
  })

  it('draws any lucide-react icon given as a component, with the same measures and tone', () => {
    const markup = html({ name: Calendar, tone: 'accent' })
    expect(markup).toMatch(/^<svg\b/)
    expect(markup).toContain('lucide-calendar')
    expect(markup).toMatch(/class="[^"]*\bicon\b/)
    expect(markup).toContain('text-accent')
    expect(markup).toContain('aria-hidden="true"')
    expect(html({ name: Target, size: 'hero' })).toMatch(/class="[^"]*\bicon-hero\b/)
  })

  it('has no built-in name outside the list (a compile-time error, a failure at run time)', () => {
    // @ts-expect-error not a built-in: pass the lucide-react component instead
    expect(() => html({ name: 'sparkles' })).toThrow()
  })
})
