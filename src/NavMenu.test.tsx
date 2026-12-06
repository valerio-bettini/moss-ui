import { Target } from 'lucide-react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { NavMenu } from './Layout.tsx'

const item = (label: string, active: boolean) => ({
  href: `#${label}`,
  icon: Target,
  label,
  active,
  onNavigate: () => {},
})

describe('NavMenu', () => {
  it('shows its own label, closed, while none of its pages is open', () => {
    const out = renderToStaticMarkup(
      <NavMenu label="Library" icon={Target} items={[item('One', false), item('Two', false)]} />,
    )
    expect(out).toContain('Library')
    expect(out).toContain('aria-expanded="false"')
    expect(out).not.toContain('One')
    expect(out).not.toContain('bg-raised')
  })

  it('lights up with the name of the open page', () => {
    const out = renderToStaticMarkup(
      <NavMenu label="Library" icon={Target} items={[item('One', false), item('Two', true)]} />,
    )
    expect(out).toContain('Two')
    expect(out).not.toContain('Library')
    expect(out).toContain('bg-raised')
  })
})
