// The rules the package promises (README, "Rules the code follows"), as pure functions over
// `{ rel, text }` files, `rel` being relative to `src/` with posix separators. `rules.test.ts` runs
// them on the real source and on small violating samples.
import { dirname, posix } from 'node:path'

export interface SourceFile {
  rel: string
  text: string
}

const isTest = (rel: string) => /\.test\.tsx?$/.test(rel)
const stripComments = (text: string) =>
  text.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '')

// ---- No words: every label is a prop the app passes ----

const ATTRIBUTE_TEXT = /\b(?:aria-label|title|placeholder|alt)="[^"{}]*[A-Za-z][^"{}]*"/
const JSX_TEXT = />\s*([A-Za-z][^<>{}=;()]*?)\s*<\//

export function textViolations({ rel, text }: SourceFile): string[] {
  if (!rel.endsWith('.tsx') || isTest(rel)) return []
  const code = stripComments(text)
  return [ATTRIBUTE_TEXT, JSX_TEXT].flatMap((re) =>
    (code.match(new RegExp(re.source, 'g')) ?? []).map(
      (m) => `${rel}: text written in a component (${m.trim().slice(0, 40)}); take it as a prop`,
    ),
  )
}

// ---- Colours are roles: a colour value is written only in src/theme/ ----

const HEX = /#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})\b/
const COLOUR_FUNCTION = /\b(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch)\((?!var\()/
const COMMENT_LINE = /^\s*(?:\/\/|\/?\*)/
const ARBITRARY = /(?:^|[\s"'`:])[a-z][\w-]*-\[[^\]\s]+\]/

export function colourViolations({ rel, text }: SourceFile): string[] {
  if (isTest(rel) || rel.startsWith('theme/')) return []
  const problems: string[] = []
  text.split('\n').forEach((line, i) => {
    if (COMMENT_LINE.test(line)) return
    if (HEX.test(line) || COLOUR_FUNCTION.test(line))
      problems.push(`${rel}:${i + 1}: colour value; use a role of the theme (src/theme)`)
  })
  return problems
}

/** Arbitrary-value classes (`w-[340px]`): a measure belongs in the scale or in a token. */
export function arbitraryViolations({ rel, text }: SourceFile): string[] {
  if (isTest(rel) || !/\.tsx?$/.test(rel)) return []
  return text
    .split('\n')
    .flatMap((line, i) =>
      !COMMENT_LINE.test(line) && ARBITRARY.test(line)
        ? [`${rel}:${i + 1}: arbitrary-value class; add a token`]
        : [],
    )
}

// ---- No app code: only itself and the packages it declares ----

const SPECIFIER = /(?:from|import)\s*\(?\s*['"]([^'"]+)['"]/g
const ICON_FILE = 'Icon.tsx'

function packageName(spec: string): string {
  const parts = spec.split('/')
  return spec.startsWith('@') ? parts.slice(0, 2).join('/') : (parts[0] ?? spec)
}

/**
 * Imports: a relative one must stay inside `src/`; a package must be declared in `package.json`
 * (`declared`), and the icon library is imported only by `Icon.tsx`.
 */
export function importViolations({ rel, text }: SourceFile, declared: Set<string>): string[] {
  if (isTest(rel)) return []
  const problems: string[] = []
  for (const [, spec = ''] of text.matchAll(SPECIFIER)) {
    if (spec.startsWith('.')) {
      const target = posix.normalize(posix.join(dirname(rel), spec))
      if (target.startsWith('..')) problems.push(`${rel} -> ${spec}: imports outside the package`)
    } else if (!spec.startsWith('node:')) {
      const name = packageName(spec)
      if (!declared.has(name)) problems.push(`${rel} -> ${spec}: ${name} is not a declared dependency`)
      if (name === 'lucide-react' && rel !== ICON_FILE)
        problems.push(`${rel} -> ${spec}: import icons only through Icon.tsx`)
    }
  }
  return problems
}
