import { describe, expect, it } from 'vitest'
import { filterOptions, selectEntries, startIndex, stepIndex } from './search-select.ts'

const options = [
  { value: 'Europe/London', label: 'Europe/London' },
  { value: 'Europe/Rome', label: 'Europe/Rome' },
  { value: 'America/New_York', label: 'America/New_York' },
  { value: 'Asia/Tokyo', label: 'Asia/Tokyo' },
]

describe('filterOptions', () => {
  it('lists everything for an empty search', () => {
    expect(filterOptions(options, '')).toHaveLength(4)
    expect(filterOptions(options, '  ')).toHaveLength(4)
  })

  it('ignores case and finds a city or a region', () => {
    expect(filterOptions(options, 'LONDON').map((o) => o.value)).toEqual(['Europe/London'])
    expect(filterOptions(options, 'europe').map((o) => o.value)).toEqual([
      'Europe/London',
      'Europe/Rome',
    ])
  })

  it('treats a space and an underscore alike, and takes the words in any order', () => {
    expect(filterOptions(options, 'new york').map((o) => o.value)).toEqual(['America/New_York'])
    expect(filterOptions(options, 'york new')).toHaveLength(1)
  })

  it('finds nothing for a word that is nowhere', () => {
    expect(filterOptions(options, 'atlantis')).toEqual([])
  })
})

describe('selectEntries', () => {
  it('puts the clear row first, for an empty search only', () => {
    expect(selectEntries(options, '', 'No second time zone')[0]).toEqual({
      value: null,
      label: 'No second time zone',
    })
    expect(selectEntries(options, 'rome', 'No second time zone')).toEqual([
      { value: 'Europe/Rome', label: 'Europe/Rome' },
    ])
  })

  it('has no clear row when none is offered', () => {
    expect(selectEntries(options, '', undefined)).toHaveLength(4)
  })
})

describe('startIndex and stepIndex', () => {
  const entries = selectEntries(options, '', 'None')
  it('starts on the chosen row, on the clear row for no choice', () => {
    expect(startIndex(entries, 'Europe/Rome')).toBe(2)
    expect(startIndex(entries, null)).toBe(0)
    expect(startIndex(entries, 'Nowhere/Land')).toBe(0)
  })

  it('moves inside the list and stops at the ends', () => {
    expect(stepIndex(0, 'ArrowUp', 5)).toBe(0)
    expect(stepIndex(4, 'ArrowDown', 5)).toBe(4)
    expect(stepIndex(1, 'ArrowDown', 5)).toBe(2)
    expect(stepIndex(1, 'End', 5)).toBe(4)
    expect(stepIndex(-1, 'ArrowDown', 0)).toBe(-1)
  })
})
