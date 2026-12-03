import { readFileSync, readdirSync } from 'node:fs'
import { join, relative } from 'node:path'
import { describe, expect, it } from 'vitest'
import {
  type SourceFile,
  arbitraryViolations,
  colourViolations,
  importViolations,
  textViolations,
} from './rules.ts'

const root = new URL('..', import.meta.url).pathname
const src = join(root, 'src')

function walk(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)],
  )
}

const files: SourceFile[] = walk(src)
  .filter((f) => /\.(tsx?|css)$/.test(f))
  .map((f) => ({ rel: relative(src, f).split('\\').join('/'), text: readFileSync(f, 'utf8') }))

const manifest = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8')) as {
  dependencies?: object
  peerDependencies?: object
}
const declared = new Set([
  ...Object.keys(manifest.dependencies ?? {}),
  ...Object.keys(manifest.peerDependencies ?? {}),
])

describe('the package keeps its promises on the real source', () => {
  it('writes no words in a component', () => {
    expect(files.flatMap(textViolations)).toEqual([])
  })
  it('writes no colour value outside src/theme', () => {
    expect(files.flatMap(colourViolations)).toEqual([])
  })
  it('uses no arbitrary-value class', () => {
    expect(files.flatMap(arbitraryViolations)).toEqual([])
  })
  it('imports only itself and its declared packages', () => {
    expect(files.flatMap((f) => importViolations(f, declared))).toEqual([])
  })
})

describe('the rules block a violation', () => {
  const file = (rel: string, text: string): SourceFile => ({ rel, text })
  it('text in a component', () => {
    expect(textViolations(file('A.tsx', '<button aria-label="Close" />'))).toHaveLength(1)
    expect(textViolations(file('A.tsx', '<Button>\n  Close\n</Button>'))).toHaveLength(1)
    expect(textViolations(file('A.tsx', '<b aria-label={p.label}>{p.text}</b>'))).toEqual([])
    expect(textViolations(file('A.test.tsx', '<b>Close</b>'))).toEqual([])
  })
  it('a colour value outside the theme', () => {
    expect(colourViolations(file('A.tsx', 'const c = "#9A3412"'))).toHaveLength(1)
    expect(colourViolations(file('css/a.css', 'a { color: rgb(1 2 3); }'))).toHaveLength(1)
    expect(colourViolations(file('theme/palette.css', ':root { --a: #9a3412; }'))).toEqual([])
    expect(colourViolations(file('A.tsx', ' * ("#123" is a reference)'))).toEqual([])
  })
  it('an arbitrary-value class', () => {
    expect(arbitraryViolations(file('A.tsx', '<div className="w-[340px]" />'))).toHaveLength(1)
    expect(arbitraryViolations(file('A.tsx', '<div className="w-panel" />'))).toEqual([])
  })
  it('an import outside the package, an undeclared package, the icon library elsewhere', () => {
    const ok = new Set(['react', 'lucide-react'])
    expect(importViolations(file('A.tsx', "import x from '../../app/x.ts'"), ok)).toHaveLength(1)
    expect(importViolations(file('A.tsx', "import x from 'zustand'"), ok)).toHaveLength(1)
    expect(importViolations(file('A.tsx', "import { Plus } from 'lucide-react'"), ok)).toHaveLength(1)
    expect(importViolations(file('Icon.tsx', "import { Plus } from 'lucide-react'"), ok)).toEqual([])
    expect(importViolations(file('a/B.tsx', "import x from '../C.tsx'\nimport 'react/jsx-runtime'"), ok)).toEqual([])
  })
})
