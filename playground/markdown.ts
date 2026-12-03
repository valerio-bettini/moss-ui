import type { Entry, Group } from './registry.ts'

const KIND_WORDS: Record<Entry['kind'], string> = {
  specific: 'for one purpose',
  common: 'common piece',
  behaviour: 'behaviour, no markup',
  foundation: 'foundation',
}

function entryText(entry: Entry): string {
  const lines = [`### ${entry.title}`, '']
  const names = entry.covers.map((name) => `\`${name}\``).join(', ')
  lines.push(`*${KIND_WORDS[entry.kind]}*${names ? ` · ${names}` : ''}`, '', entry.use, '')
  if (entry.when) lines.push(`**Use it when** ${entry.when}`, '')
  if (entry.avoid) lines.push(`**Not for** ${entry.avoid}`, '')
  if (entry.typical) lines.push(`**Typical use:** ${entry.typical} (an example, not a rule).`, '')
  if (entry.code) lines.push('```tsx', entry.code, '```', '')
  return lines.join('\n')
}

/** The component reference as one Markdown text, written from the same data as the playground page. */
export function toMarkdown(groups: Group[]): string {
  const head = [
    '# Components',
    '',
    '<!-- Generated from playground/groups by `npm run docs`; do not edit by hand. -->',
    '',
    'Every piece the package exports, by what it is for. The live version, with examples you can click, is the playground (`npm run playground`).',
    '',
    ...groups.map((g) => `- [${g.title}](#${g.title.toLowerCase().replace(/[^a-z0-9 ]/g, '').replaceAll(' ', '-')})`),
    '',
  ]
  const body = groups.map((g) => [`## ${g.title}`, '', g.intro, '', ...g.entries.map(entryText)].join('\n'))
  return `${[...head, ...body].join('\n').trimEnd()}\n`
}
