import { useState } from 'react'
import { CATEGORY_COLORS, DARK_THEME, DEFAULT_THEME, Heading, Paragraph } from '../../src/index.ts'
import roles from '../../src/theme/roles.css?raw'
import type { Group } from '../registry.ts'

const ROLE_NAMES = [
  ...new Set(
    [...(roles.split('@theme inline')[0] ?? '').matchAll(/--color-([a-z0-9-]+):/g)].map(
      (m) => m[1],
    ),
  ),
]

function RoleSwatches() {
  return (
    <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
      {ROLE_NAMES.map((name) => (
        <li key={name} className="flex items-center gap-2 text-note">
          <span
            className="size-6 shrink-0 rounded-sm border border-line"
            style={{ background: `var(--color-${name})` }}
          />
          <code>{name}</code>
        </li>
      ))}
    </ul>
  )
}

function CategorySwatches() {
  return (
    <ul className="flex flex-wrap gap-3">
      {CATEGORY_COLORS.map((name) => (
        <li key={name} className="flex items-center gap-2 text-note">
          <span
            className="size-6 rounded-sm"
            style={{ background: `var(--color-category-${name})` }}
          />
          <code>{name}</code>
        </li>
      ))}
    </ul>
  )
}

function TypeSpecimen() {
  return (
    <div className="flex flex-col gap-1">
      <Heading level={2} size="page">
        Page title, the serif for names
      </Heading>
      <Heading level={2} size="block">
        A block title
      </Heading>
      <Paragraph>
        Body text in Instrument Sans, secondary ink, tabular figures: 10:30, 12 days, 3/5.
      </Paragraph>
      <p className="text-note text-ink2">A note, 13px.</p>
    </div>
  )
}

function ShadowSwatches() {
  const names = ['card', 'raised', 'lift', 'float', 'sunken', 'key'] as const
  return (
    <ul className="flex flex-wrap gap-4">
      {names.map((n) => (
        <li
          key={n}
          className={`flex h-14 w-28 items-center justify-center rounded-lg bg-raised text-note shadow-${n}`}
        >
          shadow-{n}
        </li>
      ))}
    </ul>
  )
}

function MotionDemo() {
  const [on, setOn] = useState(false)
  return (
    <div className="flex items-center gap-6">
      <button type="button" className="btn-small" onClick={() => setOn((v) => !v)}>
        Move
      </button>
      {(['--motion-ease', '--motion-spring'] as const).map((curve) => (
        <div key={curve} className="w-40">
          <code className="text-note">{curve}</code>
          <div className="mt-1 h-3 rounded-pill bg-sunken">
            <div
              className="size-3 rounded-pill bg-accent"
              style={{
                transform: `translateX(${on ? 148 : 0}px)`,
                transition: `transform 600ms var(${curve})`,
              }}
            />
          </div>
        </div>
      ))}
    </div>
  )
}

export const foundations: Group = {
  id: 'foundations',
  title: 'Foundations',
  intro:
    'The theme, the colours, the type, the shadows and the motion: what every component is made of. Colours are roles; a component never writes a colour value.',
  entries: [
    {
      id: 'theme',
      title: 'Theme',
      covers: [
        'THEMES',
        'ThemeName',
        'DEFAULT_THEME',
        'DARK_THEME',
        'applyTheme',
        'systemTheme',
        'followSystemTheme',
      ],
      kind: 'foundation',
      use: `Two built-in themes: ${DEFAULT_THEME} (warm paper with grain, umber ink, deep moss green, clay and violet) and ${DARK_THEME} (Warm Peat: dark warm paper, parchment ink and luminous moss). A third theme is another theme-<name>.css file with its own [data-theme] block; the guard test checks its contrast.`,
      when: 'you start an app: write data-theme on the root of index.html (so the first paint is right), call followSystemTheme() to follow the OS preference, or call applyTheme to switch explicitly.',
      code: "import { applyTheme, DARK_THEME, followSystemTheme } from 'moss-ui'\nconst stop = followSystemTheme()\n// or pick one explicitly:\napplyTheme(DARK_THEME)",
    },
    {
      id: 'roles',
      title: 'Colour roles',
      covers: [],
      kind: 'foundation',
      use: 'Every colour is a role with one meaning: the accent is for actions and where you are; warm is for emphasis such as In progress; blocked, recheck and done are the signals; tertiary (a calm violet) is for what is neither. Use the role as a Tailwind class (bg-accent, text-ink2, border-line).',
      avoid: 'writing a hex or rgb value in a component: the theme guard fails on it in the theme files, and roles are enough everywhere else.',
      example: RoleSwatches,
    },
    {
      id: 'category-colours',
      title: 'Category colours',
      covers: ['CATEGORY_COLORS', 'CategoryColor', 'isCategoryColor'],
      kind: 'specific',
      use: 'Ten named colours for telling things apart: areas, teams, projects, streams. Each has a solid colour, a light tint and an edge.',
      when: 'the app has a closed list of things that deserve a colour each, and the colour carries meaning (a bar on a card, a dot beside a name, a book on a shelf). Store the name, never the value.',
      avoid: 'decoration, or a status (statuses have their own signals).',
      example: CategorySwatches,
      code: '<Card categoryColor="teal">…</Card>\n<ColorDot color="plum" />\nisCategoryColor(value) // from data you do not trust',
    },
    {
      id: 'type',
      title: 'Type',
      covers: [],
      kind: 'foundation',
      use: 'A serif (Iowan Old Style, then Fraunces) for titles and names; a sans (Avenir Next, then Instrument Sans) for everything else; figures line up in tables and times.',
      example: TypeSpecimen,
    },
    {
      id: 'shadows',
      title: 'Shadows',
      covers: [],
      kind: 'foundation',
      use: 'Layered shadows give depth in steps: card (a row), raised (a container), lift (hovered), float (a popover or dialog), sunken (a well), key (a keycap).',
      example: ShadowSwatches,
    },
    {
      id: 'motion',
      title: 'Motion',
      covers: [],
      kind: 'foundation',
      use: 'One duration (--motion-duration) and two curves: --motion-ease (quick start, soft landing) and --motion-spring (the same with a small overshoot, for what is let go of). Everything is switched off by one rule under prefers-reduced-motion.',
      avoid: 'a new curve or duration for one component; add a token and say why.',
      example: MotionDemo,
    },
    {
      id: 'input-modality',
      title: 'Keyboard or pointer',
      covers: ['trackInputModality', 'InputModality'],
      kind: 'behaviour',
      use: 'Writes data-input="keyboard" or "pointer" on the root. The keyboard selection ring and the actions of the selected row show only while the keyboard drives; never at load, never after a click.',
      when: 'the app has lists driven by keys (j and k). Call it once at start.',
      code: "import { trackInputModality } from 'moss-ui'\ntrackInputModality()",
    },
  ],
}
