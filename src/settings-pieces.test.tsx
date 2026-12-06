import { Clock, User } from 'lucide-react'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { SectionNav } from './SectionNav.tsx'
import { Segmented } from './Segmented.tsx'

const sections = [
  { id: 'a', label: 'Alpha', icon: User },
  { id: 'b', label: 'Beta', icon: Clock },
] as const

const nav = (layout: 'side' | 'tabs') =>
  renderToStaticMarkup(
    createElement(SectionNav, {
      sections,
      current: 'b',
      layout,
      testId: 'nav',
      onSelect: () => {},
    }),
  )

describe('SectionNav', () => {
  it('marks the current section and gives each button its test id', () => {
    const markup = nav('side')
    expect(markup).toContain('data-testid="nav-a" class')
    expect(markup.match(/aria-pressed="true"/g)).toHaveLength(1)
    expect(markup).toMatch(/aria-pressed="true"[^>]*data-testid="nav-b"/)
  })

  it('has icons at the side and none as tabs', () => {
    expect(nav('side').match(/<svg/g)).toHaveLength(2)
    expect(nav('tabs')).not.toContain('<svg')
  })
})

describe('Segmented', () => {
  const html = (disabled: boolean) =>
    renderToStaticMarkup(
      createElement(Segmented, {
        options: [
          { value: 'primary', label: 'Primary', sub: 'Berlin' },
          { value: 'second', label: 'Second', sub: 'London' },
        ],
        value: 'second',
        disabled,
        testId: 'seg',
        onChange: () => {},
      }),
    )

  it('shows the label and what it means now, and the chosen one pressed', () => {
    const markup = html(false)
    expect(markup).toContain('Berlin')
    expect(markup).toContain('London')
    expect(markup).toMatch(/aria-pressed="true"[^>]*data-testid="seg-second"/)
  })

  it('disables every segment when it is off', () => {
    expect(html(true).match(/disabled=""/g)).toHaveLength(2)
  })
})
