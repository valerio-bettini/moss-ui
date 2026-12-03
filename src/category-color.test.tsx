import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { CATEGORY_COLORS } from './theme/category-colors.ts'
import { Card } from './Card.tsx'
import { Chip, FilterChip, CategoryChip, PersonChip, SubCategoryChip } from './Chip.tsx'
import { ColorSwatches } from './ColorSwatches.tsx'
import { KeyHints } from './KeyHints.tsx'
import { ListToolbar } from './ListToolbar.tsx'
import { categoryStyle } from './category-color.ts'

const html = (node: Parameters<typeof renderToStaticMarkup>[0]) => renderToStaticMarkup(node)
const text = (markup: string) => markup.replace(/<[^>]*>/g, '')

describe('categoryStyle', () => {
  it('points --category at the theme colour, and does nothing without a colour', () => {
    expect(categoryStyle('teal')).toEqual({ '--category': 'var(--color-category-teal)' })
    expect(categoryStyle(null)).toBeUndefined()
    expect(categoryStyle(undefined)).toBeUndefined()
  })
})

describe('coloured Chip', () => {
  it('stays neutral without a colour', () => {
    const markup = html(<CategoryChip name="Team" color={null} />)
    expect(markup).toContain('bg-surface')
    expect(markup).not.toContain('--category')
    expect(markup).not.toContain('bg-category-tint')
  })

  it('is tinted with a colour, keeps the name written and the text in the ink', () => {
    const markup = html(<CategoryChip name="Team" color="plum" />)
    expect(text(markup)).toBe('Team')
    expect(markup).toContain('--category:var(--color-category-plum)')
    expect(markup).toContain('bg-category-tint')
    expect(markup).toMatch(/ text-ink inline-block/)
  })

  it('shows no hash for a Stream, also when it was written as a #mention', () => {
    expect(html(<CategoryChip name="Team" color="plum" />)).not.toContain('<svg')
  })

  it('tints a Chip without an icon too', () => {
    expect(html(<Chip categoryColor="sky">x</Chip>)).toContain('bg-category-tint')
  })

  it('lets .category-chip win without conflicting border, radius, padding or weight utilities', () => {
    const markup = html(<CategoryChip name="Team" color="plum" />)
    const classes = (/class="([^"]+)"/.exec(markup)?.[1] ?? '').split(/\s+/)
    expect(classes).toContain('category-chip')
    expect(classes).not.toContain('rounded-pill')
    expect(classes).not.toContain('border')
    expect(classes).not.toContain('px-2')
    expect(classes).not.toContain('font-normal')
  })

  it('gives PersonChip a full pill without a conflicting rounded-pill utility', () => {
    const plain = (/class="([^"]+)"/.exec(html(<PersonChip>Ada R.</PersonChip>))?.[1] ?? '').split(
      /\s+/,
    )
    const removable = (
      /class="([^"]+)"/.exec(
        html(
          <PersonChip onRemove={() => {}} removeLabel="Remove">
            Ada R.
          </PersonChip>,
        ),
      )?.[1] ?? ''
    ).split(/\s+/)
    expect(plain).toContain('rounded-full')
    expect(plain).not.toContain('rounded-pill')
    expect(removable).toContain('rounded-full')
    expect(removable).not.toContain('rounded-pill')
  })
})

describe('SubCategoryChip', () => {
  it('draws a neutral rectangular chip with a dot when no valid colour is given', () => {
    const markup = html(<SubCategoryChip color={null}>detail</SubCategoryChip>)
    expect(text(markup)).toBe('detail')
    expect(markup).toContain('sub-category-chip')
    expect(markup).not.toContain('data-coloured="true"')
    expect(markup).not.toContain('--category')
    expect(markup).toContain('bg-ink2/40')
  })

  it('ignores an invalid colour value at runtime', () => {
    const markup = html(
      <SubCategoryChip color={'not-a-colour' as never}>detail</SubCategoryChip>,
    )
    expect(markup).not.toContain('data-coloured="true"')
    expect(markup).not.toContain('--category')
  })

  it('uses the category colour for its border and dot while keeping children intact', () => {
    const markup = html(<SubCategoryChip color="teal">detail</SubCategoryChip>)
    expect(text(markup)).toBe('detail')
    expect(markup).toContain('data-coloured="true"')
    expect(markup).toContain('--category:var(--color-category-teal)')
    expect(markup).toContain('bg-category')
  })

  it('marks the selected state visually without making the chip a button', () => {
    const markup = html(
      <SubCategoryChip color="ochre" selected>
        focus
      </SubCategoryChip>,
    )
    expect(markup).toMatch(/^<span /)
    expect(markup).toContain('data-selected="true"')
    expect(markup).not.toContain('aria-pressed')
  })

  it('renders a remove button with the app label when onRemove is provided', () => {
    const markup = html(
      <SubCategoryChip color="plum" onRemove={() => {}} removeLabel="Remove item" removing>
        tag
      </SubCategoryChip>,
    )
    expect(markup).toContain('<button type="button" title="Remove item" disabled=""')
    expect(markup).toContain('<span class="sr-only">Remove item</span>')
  })
})

describe('FilterChip and Card with a colour', () => {
  it('puts a dot before the label of a coloured filter, none for a neutral one', () => {
    expect(html(<FilterChip categoryColor="teal">Team</FilterChip>)).toContain('bg-category')
    expect(html(<FilterChip>Team</FilterChip>)).not.toContain('bg-category')
  })

  it('draws the bar on the left edge only for a coloured Stream', () => {
    expect(html(<Card categoryColor="clay" />)).toContain('category-bar')
    expect(html(<Card categoryColor={null} />)).not.toContain('category-bar')
  })

  it('draws the top edge instead when asked, and nothing for a neutral Stream', () => {
    const top = html(<Card categoryColor="clay" categoryEdge="top" />)
    expect(top).toContain('category-edge')
    expect(top).not.toContain('category-bar')
    expect(html(<Card categoryColor={null} categoryEdge="top" />)).not.toContain('category-edge')
  })
})

describe('ColorSwatches', () => {
  const swatches = (value: Parameters<typeof ColorSwatches>[0]['value']) =>
    html(<ColorSwatches id="c" label="Colour" value={value} onChange={() => {}} />)

  it('offers the ten colours as one radio group, and no None', () => {
    const markup = swatches(null)
    expect(markup.match(/type="radio"/g)).toHaveLength(CATEGORY_COLORS.length)
    expect(markup.match(/name="c"/g)).toHaveLength(CATEGORY_COLORS.length)
    expect(markup).not.toContain('None')
    for (const color of CATEGORY_COLORS) expect(markup).toContain(`>${color}</span>`)
  })

  it('checks only the chosen one, with a check mark besides the colour', () => {
    const markup = swatches('teal')
    expect(markup.match(/checked=""/g)).toHaveLength(1)
    expect(markup.match(/<svg/g)).toHaveLength(1)
    expect(swatches(null).match(/<svg/g)).toBeNull()
    expect(swatches(null).match(/checked=""/g)).toBeNull() // no colour: nothing is chosen
  })

  it('keeps the label as a visually hidden legend when asked', () => {
    const markup = html(
      <ColorSwatches id="c" label="Colour" hideLabel value={null} onChange={() => {}} />,
    )
    expect(markup).toMatch(/<legend class="sr-only">Colour<\/legend>/)
    expect(swatches(null)).not.toContain('sr-only">Colour')
  })

  it('can be disabled while a save runs', () => {
    expect(
      html(<ColorSwatches id="c" label="Colour" value={null} disabled onChange={() => {}} />),
    ).toMatch(/<fieldset[^>]* disabled=""/)
  })
})

describe('ListToolbar', () => {
  it('has its controls at the left and an Add button with the add icon at the right', () => {
    const markup = html(
      createElement(
        ListToolbar,
        { add: { label: 'Add', onClick: () => {} } },
        createElement('span', null, 'Search'),
      ),
    )
    expect(markup).toMatch(/<button[^>]*>.*<svg.*Add<\/button>/)
    expect(text(markup)).toBe('SearchAdd')
  })

  it('has no Add button when the page cannot add (the Board)', () => {
    expect(html(createElement(ListToolbar, null, 'Filter'))).not.toContain('<button')
  })
})

describe('KeyHints', () => {
  it('says each key once and leaves out a command without a key', () => {
    const markup = html(
      createElement(KeyHints, {
        hints: [
          ['j k', 'move'],
          [null, 'open'],
        ],
      }),
    )
    expect(text(markup)).toBe('j k move')
  })
})
