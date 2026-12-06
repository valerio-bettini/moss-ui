import { House, Target } from 'lucide-react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { DoneMark } from './DoneMark.tsx'
import { DoneToggle } from './DoneToggle.tsx'
import { NavItem } from './Layout.tsx'
import { Numeral } from './Numeral.tsx'
import { ProgressRing } from './ProgressRing.tsx'
import { SectionCard } from './SectionCard.tsx'

describe('ProgressRing', () => {
  it('fills done of total', () => {
    expect(renderToStaticMarkup(<ProgressRing done={1} total={3} />)).toContain(
      'stroke-dasharray="33 100"',
    )
    expect(renderToStaticMarkup(<ProgressRing done={3} total={3} />)).toContain(
      'stroke-dasharray="100 100"',
    )
  })

  it('puts the fraction inside the ring and the words in the title', () => {
    const html = renderToStaticMarkup(<ProgressRing done={1} total={2} />)
    expect(html).toContain('1/2')
    expect(html).toContain('title="1 of 2 done"')
    expect(html).not.toMatch(/>1 of 2 done</)
  })

  it('draws nothing for an empty Focus', () => {
    expect(renderToStaticMarkup(<ProgressRing done={0} total={0} />)).toBe('')
  })
})

describe('DoneMark', () => {
  it('is filled once done, and does not pop on first render', () => {
    const done = renderToStaticMarkup(<DoneMark done />)
    expect(done).toContain('done-mark-on')
    expect(done).not.toContain('done-mark-pop')
    expect(renderToStaticMarkup(<DoneMark done={false} />)).not.toContain('done-mark-on')
  })
})

describe('DoneToggle', () => {
  it('is a button named by what a click does', () => {
    const open = renderToStaticMarkup(
      <DoneToggle
        markDoneLabel="Mark done"
        markNotDoneLabel="Mark not done"
        done={false}
        onToggle={() => {}}
      />,
    )
    expect(open).toContain('<button')
    expect(open).toContain('Mark done')
    expect(open).not.toContain('done-mark-on')
    const done = renderToStaticMarkup(
      <DoneToggle
        markDoneLabel="Mark done"
        markNotDoneLabel="Mark not done"
        done
        onToggle={() => {}}
      />,
    )
    expect(done).toContain('Mark not done')
    expect(done).toContain('done-mark-on')
  })
})

describe('NavItem', () => {
  const nav = (active: boolean) =>
    renderToStaticMarkup(
      <NavItem href="/" icon={House} active={active} onNavigate={() => {}}>
        Today
      </NavItem>,
    )

  it('raises the active item as a soft pill, without the heavy outline', () => {
    expect(nav(true)).toContain('bg-raised')
    expect(nav(true)).toContain('aria-current="page"')
    expect(nav(false)).not.toContain('bg-raised')
  })
})

describe('Numeral', () => {
  it('sets the number in a neutral tile, never in a Stream colour', () => {
    const html = renderToStaticMarkup(<Numeral tile>2</Numeral>)
    expect(html).toContain('bg-accent-soft')
    expect(html).not.toContain('--category')
    expect(renderToStaticMarkup(<Numeral>2</Numeral>)).not.toContain('bg-accent-soft')
  })
})

describe('SectionCard', () => {
  it('draws the Today head (icon tile and fading rule) only when given an icon', () => {
    const plain = renderToStaticMarkup(<SectionCard title="Due">x</SectionCard>)
    expect(plain).not.toContain('fade-rule')
    const today = renderToStaticMarkup(
      <SectionCard title="Today's Focus" icon={Target} meta="1 of 2 done">
        x
      </SectionCard>,
    )
    expect(today).toContain('fade-rule')
    expect(today).toContain('bg-accent-soft')
    expect(today).toContain('shadow-raised')
    expect(today).toContain('1 of 2 done')
  })
})
