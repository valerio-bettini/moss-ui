import type { ReactElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { Timeline, TimelineDot, TimelineItem } from './Timeline.tsx'
import type { TimelineConfig } from './timeline-config.ts'

const html = (node: ReactElement) => renderToStaticMarkup(node)

describe('Timeline', () => {
  it('is a plain list with no lead column and a plain axis unless configured', () => {
    const out = html(<Timeline />)
    expect(out).toContain('class="timeline"')
    expect(out).not.toContain('timeline-led')
    expect(out).not.toContain('timeline-progress')
    expect(out).not.toContain('--timeline-')
  })

  it('hands the lead width and the dot gap to the theme as tokens', () => {
    const out = html(<Timeline config={{ lead: '58px', dotGap: '3px' }} />)
    expect(out).toContain('timeline-led')
    expect(out).toContain('--timeline-lead:58px')
    expect(out).toContain('--timeline-dot-gap:3px')
  })

  it('keeps the caller style next to the tokens', () => {
    expect(html(<Timeline config={{ lead: '4rem' }} style={{ gap: 2 }} />)).toContain('gap:2px')
  })

  it('draws the progress axis only when asked, light or dashed ahead', () => {
    const progress = html(<Timeline config={{ axis: { mode: 'progress' } }} />)
    expect(progress).toContain('timeline-progress')
    expect(progress).not.toContain('timeline-ahead-dashed')
    expect(html(<Timeline config={{ axis: { mode: 'progress', ahead: 'dashed' } }} />)).toContain(
      'timeline-ahead-dashed',
    )
    expect(html(<Timeline config={{ axis: { ahead: 'dashed' } }} />)).not.toContain('timeline-')
  })
})

describe('TimelineItem', () => {
  const config: TimelineConfig = {
    dots: { default: { relief: true }, over: { tone: 'quiet', size: 'sm' } },
  }
  const item = (extra: Partial<Parameters<typeof TimelineItem>[0]> = {}) =>
    html(
      <Timeline config={config}>
        <TimelineItem lead={<b>lead</b>} {...extra}>
          body
        </TimelineItem>
      </Timeline>,
    )

  it('lays the cells in order: lead, marker, body', () => {
    const out = item()
    expect(out.indexOf('lead</b>')).toBeLessThan(out.indexOf('timeline-marker'))
    expect(out.indexOf('timeline-marker')).toBeLessThan(out.indexOf('body'))
  })

  it('writes the trail only when it is given', () => {
    expect(item()).not.toContain('timeline-trail')
    expect(item({ trail: <u>t</u> })).toContain('timeline-trail')
  })

  it('takes the props of a list item and keeps its own class', () => {
    const out = html(
      <TimelineItem className="mine" data-testid="row" title="tip">
        body
      </TimelineItem>,
    )
    expect(out).toContain('timeline-item mine')
    expect(out).toContain('data-testid="row"')
    expect(out).toContain('title="tip"')
  })

  it('gets the default dot of the config, and a named kind over it', () => {
    expect(item()).toContain('timeline-dot-relief')
    const over = item({ dot: 'over' })
    expect(over).toContain('timeline-dot-quiet')
    expect(over).toContain('timeline-dot-sm')
    expect(over).toContain('timeline-dot-relief')
  })

  it('takes a dot described on the spot, and a marker of its own over any dot', () => {
    expect(item({ dot: { variant: 'hollow' } })).toContain('timeline-dot-hollow')
    const own = item({ marker: <i>mine</i> })
    expect(own).toContain('<i>mine</i>')
    expect(own).not.toContain('timeline-dot')
  })

  it('says a row is over for the axis', () => {
    expect(item({ over: true })).toContain('data-over="true"')
    expect(item()).not.toContain('data-over')
  })
})

describe('TimelineDot', () => {
  it('is a solid, middle-sized, flat, ink dot by default, hidden from assistive technology', () => {
    const out = html(<TimelineDot />)
    expect(out).toContain('class="timeline-dot"')
    expect(out).toContain('aria-hidden="true"')
  })

  it('can be hollow, quiet, accent, small or large, in relief, and pulse', () => {
    const out = html(<TimelineDot variant="hollow" tone="quiet" size="sm" relief pulse />)
    for (const name of ['hollow', 'quiet', 'sm', 'relief', 'pulse']) {
      expect(out).toContain(`timeline-dot-${name}`)
    }
    const accent = html(<TimelineDot tone="accent" size="lg" />)
    expect(accent).toContain('timeline-dot-accent')
    expect(accent).toContain('timeline-dot-lg')
  })

  it('shows its icon, and an icon makes the dot large unless a size is set', () => {
    expect(html(<TimelineDot icon="done" />)).toContain('timeline-dot-lg')
    expect(html(<TimelineDot icon="done" />)).toContain('<svg')
    expect(html(<TimelineDot icon="done" size="md" />)).not.toContain('timeline-dot-lg')
    expect(html(<TimelineDot />)).not.toContain('<svg')
  })
})
