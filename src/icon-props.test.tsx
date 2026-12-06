import { Archive, Hash, Kanban, RefreshCw } from 'lucide-react'
import { type ReactElement, createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { Button } from './Button.tsx'
import { Chip } from './Chip.tsx'
import { ConfirmButton } from './ConfirmButton.tsx'
import { NavItem } from './Layout.tsx'
import { Signal } from './Text.tsx'

const html = (element: ReactElement) => renderToStaticMarkup(element)
const svgs = (markup: string) => markup.match(/<svg/g)?.length ?? 0

describe('the icon-button look', () => {
  it('is shared by every icon-only button, whatever its variant', () => {
    for (const variant of ['small', 'link', 'primary'] as const) {
      const markup = html(createElement(Button, { icon: 'hide', iconOnly: true, variant }, 'Hide'))
      expect(markup).toContain('btn-icon')
      expect(markup).not.toContain('btn-small')
    }
  })

  it('is not used by a button that has text beside its icon', () => {
    expect(html(createElement(Button, { icon: 'add' }, 'Add a link'))).not.toContain('btn-icon')
  })
})

describe('Button icons', () => {
  it('puts the icon before the text, and no icon without one', () => {
    const withIcon = html(createElement(Button, { icon: 'add' }, 'Add a link'))
    expect(withIcon).toMatch(/<button[^>]*><svg.*<\/svg>Add a link<\/button>/)
    expect(withIcon).toContain('inline-flex')
    expect(svgs(html(createElement(Button, null, 'Add')))).toBe(0)
  })

  it('keeps the text of an icon-only button for assistive technology, as its tooltip', () => {
    const markup = html(createElement(Button, { icon: RefreshCw, iconOnly: true }, 'Refresh'))
    expect(markup).toContain('<span class="sr-only">Refresh</span>')
    expect(markup).toContain('title="Refresh"')
    expect(svgs(markup)).toBe(1)
  })

  it('lets a given title win, and an undefined one change nothing', () => {
    const given = { icon: RefreshCw, iconOnly: true, title: 'Refresh now' } as const
    expect(html(createElement(Button, given, 'Refresh'))).toContain('title="Refresh now"')
    const undef = { icon: RefreshCw, iconOnly: true, title: undefined } as const
    expect(html(createElement(Button, undef, 'Refresh'))).toContain('title="Refresh"')
  })

  it('gives no tooltip to a child that is not a string, and none to a text button', () => {
    const child = createElement('b', null, 'Hi')
    expect(html(createElement(Button, { icon: 'close', iconOnly: true }, child))).not.toContain(
      'title=',
    )
    expect(html(createElement(Button, null, 'Close'))).not.toContain('title=')
  })

  it('refuses an icon-only button without an icon at compile time', () => {
    // @ts-expect-error iconOnly needs an icon
    const bad = createElement(Button, { iconOnly: true }, 'Refresh')
    expect(bad).toBeDefined()
  })
})

describe('icons in other components', () => {
  it('Chip shows its icon before the label, and none by default', () => {
    expect(html(createElement(Chip, { icon: Hash }, 'Mobile'))).toMatch(/<svg.*<\/svg><span/)
    expect(svgs(html(createElement(Chip, null, 'Mobile')))).toBe(0)
  })

  it('Signal shows its icon in the tone of its words, and none by default', () => {
    const markup = html(createElement(Signal, { tone: 'done', icon: 'done', children: 'Done' }))
    expect(svgs(markup)).toBe(1)
    expect(markup).toContain('text-done')
    expect(svgs(html(createElement(Signal, { tone: 'done', children: 'Done' })))).toBe(0)
  })

  it('NavItem draws its icon in accent when active and secondary otherwise', () => {
    const item = (active: boolean) =>
      html(
        createElement(NavItem, {
          href: '/board',
          icon: Kanban,
          active,
          onNavigate: () => {},
          children: 'Board',
        }),
      )
    expect(item(true)).toContain('text-accent')
    expect(item(false)).toContain('text-ink2')
    expect(svgs(item(true))).toBe(1)
  })

  it('ConfirmButton shows its icon beside the label, also with none given', () => {
    const base = {
      label: 'Archive',
      confirmLabel: 'Confirm',
      armed: false,
      onArmedChange: () => {},
      onConfirm: () => {},
    }
    expect(svgs(html(createElement(ConfirmButton, { ...base, icon: Archive })))).toBe(1)
    expect(svgs(html(createElement(ConfirmButton, base)))).toBe(0)
  })
})
