import { describe, expect, it } from 'vitest'
import { titleToSave } from './title-edit.ts'

describe('titleToSave', () => {
  it('saves a new title, trimmed', () => {
    expect(titleToSave('  Plan the quarter ', 'Plan')).toBe('Plan the quarter')
  })

  it('saves nothing for an empty title, so the old one comes back', () => {
    expect(titleToSave('', 'Plan')).toBeNull()
    expect(titleToSave('   ', 'Plan')).toBeNull()
  })

  it('saves nothing when the title did not change, even around spaces', () => {
    expect(titleToSave('Plan', 'Plan')).toBeNull()
    expect(titleToSave(' Plan ', 'Plan')).toBeNull()
  })

  it('keeps Unicode and long titles as they are', () => {
    expect(titleToSave('Écrire le plan 日本語', 'x')).toBe('Écrire le plan 日本語')
    expect(titleToSave('x'.repeat(500), 'y')).toHaveLength(500)
  })
})
