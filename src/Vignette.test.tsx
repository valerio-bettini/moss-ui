import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { Vignette, type VignetteName } from './Vignette.tsx'

const NAMES: VignetteName[] = ['tray', 'notebook', 'compass', 'chairs', 'calendar']

describe('Vignette', () => {
  it('draws each name as its own ink drawing, with no words in it', () => {
    const drawings = NAMES.map((name) => renderToStaticMarkup(<Vignette name={name} />))
    expect(new Set(drawings).size).toBe(NAMES.length)
    for (const [index, markup] of drawings.entries()) {
      expect(markup).toContain(`data-vignette="${NAMES[index]}"`)
      expect(markup).toContain('aria-hidden="true"')
      expect(markup).not.toMatch(/<text|<tspan/)
    }
  })

  it('has a ground shadow and one pale fill, and is the small size on request', () => {
    const markup = renderToStaticMarkup(<Vignette name="tray" size="sm" />)
    expect(markup).toContain('vignette-shadow')
    expect(markup).toContain('vignette-tint')
    expect(markup).toContain('vignette-sm')
  })
})
