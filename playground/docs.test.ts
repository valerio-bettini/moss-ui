import { readFileSync, writeFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { groups } from './groups/index.ts'
import { toMarkdown } from './markdown.ts'

const index = readFileSync(new URL('../src/index.ts', import.meta.url), 'utf8')

/** Every name the package exports, read from its public file. */
function exportedNames(): string[] {
  const names: string[] = []
  for (const match of index.matchAll(/export\s+(?:type\s+)?\{([^}]+)\}/g)) {
    for (const part of (match[1] ?? '').split(',')) {
      const name = part
        .trim()
        .replace(/^type\s+/, '')
        .split(/\s+as\s+/)
        .pop()
      if (name) names.push(name)
    }
  }
  return names
}

const entries = groups.flatMap((group) => group.entries)

describe('the playground documents the package', () => {
  it('every exported name is covered by an entry', () => {
    const covered = new Set(entries.flatMap((entry) => entry.covers))
    expect(exportedNames().filter((name) => !covered.has(name))).toEqual([])
  })

  it('no entry covers a name the package does not export', () => {
    const exported = new Set(exportedNames())
    expect(entries.flatMap((e) => e.covers).filter((name) => !exported.has(name))).toEqual([])
  })

  it('every entry says what it is for, and a specific one says when', () => {
    expect(entries.filter((e) => !e.use.trim()).map((e) => e.id)).toEqual([])
    expect(
      entries.filter((e) => e.kind === 'specific' && !e.when?.trim()).map((e) => e.id),
    ).toEqual([])
  })

  it('entry ids are unique', () => {
    const ids = entries.map((e) => e.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('docs/COMPONENTS.md is what the playground data says (run `npm run docs` to write it)', () => {
    const file = new URL('../docs/COMPONENTS.md', import.meta.url)
    const text = toMarkdown(groups)
    if (process.env.UPDATE_DOCS) writeFileSync(file, text)
    expect(readFileSync(file, 'utf8')).toBe(text)
  })
})
