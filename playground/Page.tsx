import { useEffect, useState } from 'react'
import {
  Card,
  DARK_THEME,
  DEFAULT_THEME,
  Heading,
  Paragraph,
  Tag,
  applyTheme,
  followSystemTheme,
} from '../src/index.ts'
import { groups } from './groups/index.ts'
import type { Entry, Kind } from './registry.ts'

type ThemeChoice = 'system' | 'light' | 'dark'

const THEME_OPTIONS: readonly { value: ThemeChoice; label: string }[] = [
  { value: 'system', label: 'System' },
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
]

function ThemeSwitch() {
  const [choice, setChoice] = useState<ThemeChoice>('system')

  useEffect(() => {
    if (choice === 'system') return followSystemTheme()
    applyTheme(choice === 'dark' ? DARK_THEME : DEFAULT_THEME)
  }, [choice])

  return (
    <div className="mb-5 flex flex-wrap gap-1.5" role="group" aria-label="Theme">
      {THEME_OPTIONS.map((option) => (
        <button
          key={option.value}
          type="button"
          className="btn-small"
          aria-pressed={choice === option.value}
          onClick={() => setChoice(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}

const KIND_WORDS: Record<Kind, string> = {
  specific: 'for one purpose',
  common: 'common piece',
  behaviour: 'behaviour',
  foundation: 'foundation',
}

function EntryView({ entry }: { entry: Entry }) {
  return (
    <Card size="panel" id={entry.id} className="mb-5 scroll-mt-6">
      <div className="mb-1 flex flex-wrap items-center gap-2">
        <Heading level={3} size="block">
          {entry.title}
        </Heading>
        <Tag>{KIND_WORDS[entry.kind]}</Tag>
        {entry.covers.map((name) => (
          <code key={name} className="rounded-xs bg-sunken px-1.5 text-note text-ink2">
            {name}
          </code>
        ))}
      </div>
      <Paragraph className="mb-2">{entry.use}</Paragraph>
      {entry.when && (
        <Paragraph className="mb-1">
          <b>Use it when</b> {entry.when}
        </Paragraph>
      )}
      {entry.avoid && (
        <Paragraph className="mb-1">
          <b>Not for</b> {entry.avoid}
        </Paragraph>
      )}
      {entry.typical && (
        <Paragraph className="mb-1 text-ink2">
          <b>Typical use</b> {entry.typical} (an example, not a rule).
        </Paragraph>
      )}
      {entry.example && (
        <div className="mt-3 rounded-lg border border-line-soft bg-background p-4">
          {entry.example()}
        </div>
      )}
      {entry.code && (
        <pre className="mt-3 overflow-x-auto rounded-lg bg-sunken p-3 text-note text-ink">
          {entry.code}
        </pre>
      )}
    </Card>
  )
}

export function Page() {
  return (
    <div className="mx-auto flex max-w-[1180px] gap-8 px-page-x py-8">
      <nav aria-label="Groups" className="sticky top-6 h-fit w-48 shrink-0">
        <Heading level={1} size="page" className="mb-1">
          moss-ui
        </Heading>
        <Paragraph className="mb-3 text-note text-ink2">
          Theme, motion and what each piece is for.
        </Paragraph>
        <ThemeSwitch />
        <ul className="flex flex-col gap-1">
          {groups.map((group) => (
            <li key={group.id}>
              <a className="text-nav text-ink2 hover:text-ink" href={`#${group.id}`}>
                {group.title}
              </a>
            </li>
          ))}
        </ul>
        <Paragraph className="mt-6 text-note text-ink2">
          Reduced motion: turn on Reduce Motion in the system settings and the movement stops.
        </Paragraph>
      </nav>
      <main className="min-w-0 flex-1">
        {groups.map((group) => (
          <section key={group.id} id={group.id} className="mb-10 scroll-mt-6">
            <Heading level={2} size="block" className="mb-1">
              {group.title}
            </Heading>
            <Paragraph className="mb-4 text-ink2">{group.intro}</Paragraph>
            {group.entries.map((entry) => (
              <EntryView key={entry.id} entry={entry} />
            ))}
          </section>
        ))}
      </main>
    </div>
  )
}
