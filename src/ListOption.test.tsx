import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { ListOption } from './ListOption.tsx'

const noop = () => {}

describe('ListOption', () => {
  it('marks the active row with bg-sunken and is-selected for the keyboard selection ring', () => {
    const active = renderToStaticMarkup(
      <ListOption active selected={false} onHover={noop} onChoose={noop}>
        Alpha
      </ListOption>,
    )
    const idle = renderToStaticMarkup(
      <ListOption active={false} selected={false} onHover={noop} onChoose={noop}>
        Beta
      </ListOption>,
    )
    expect(active).toContain('data-active="true"')
    expect(active).toContain('bg-sunken')
    expect(active).toContain('is-selected')
    expect(idle).toContain('data-active="false"')
    expect(idle).not.toContain('bg-sunken')
    expect(idle).not.toContain('is-selected')
  })

  it('ticks the selected row and dims a muted row', () => {
    const markup = renderToStaticMarkup(
      <ListOption active={false} selected muted onHover={noop} onChoose={noop}>
        Gamma
      </ListOption>,
    )
    expect(markup).toContain('aria-selected="true"')
    expect(markup).toContain('text-ink2')
    expect(markup).toContain('<svg')
  })
})
