import { Trash2 } from 'lucide-react'
import { useState } from 'react'
import {
  Button,
  ChipLink,
  ConfirmButton,
  CopyButton,
  FilterBar,
  FilterChip,
  LinkRow,
  MoreLink,
  NameLink,
  RevealToggle,
  Segmented,
  TextLink,
} from '../../src/index.ts'
import type { Group } from '../registry.ts'

const noop = () => {}

function Buttons() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button>Primary</Button>
      <Button variant="large">Large</Button>
      <Button variant="small" icon="add">
        Small
      </Button>
      <Button variant="link">A quiet link</Button>
      <Button variant="icon" icon="close" iconOnly>
        Close
      </Button>
    </div>
  )
}

function Confirm() {
  const [armed, setArmed] = useState(false)
  const [done, setDone] = useState(false)
  return (
    <div className="flex items-center gap-4">
      <ConfirmButton
        label="Delete"
        confirmLabel="Click again to delete"
        icon={Trash2}
        armed={armed}
        onArmedChange={setArmed}
        onConfirm={() => setDone(true)}
      />
      <span className="text-note text-ink2">
        {done ? 'Deleted (this is a demo).' : 'Click, then click again before the bar empties.'}
      </span>
    </div>
  )
}

function Segments() {
  const [value, setValue] = useState<'a' | 'b'>('a')
  return (
    <Segmented
      testId="demo"
      value={value}
      options={[
        { value: 'a', label: 'Primary', sub: 'Berlin' },
        { value: 'b', label: 'Second', sub: 'Lisbon' },
      ]}
      onChange={setValue}
    />
  )
}

function Filters() {
  const [on, setOn] = useState('all')
  return (
    <FilterBar label="Filter">
      {['all', 'open', 'done'].map((name) => (
        <FilterChip key={name} active={on === name} onClick={() => setOn(name)}>
          {name}
        </FilterChip>
      ))}
      <FilterChip dashed>+ Add</FilterChip>
    </FilterBar>
  )
}

function Links() {
  const [open, setOpen] = useState(false)
  return (
    <div className="flex flex-col items-start gap-3">
      <TextLink href="#actions" onNavigate={noop}>
        A link inside text
      </TextLink>
      <NameLink href="#actions" onNavigate={noop}>
        A name as a link
      </NameLink>
      <MoreLink href="#actions" onNavigate={noop}>
        See it on the Board →
      </MoreLink>
      <ChipLink href="#actions" onNavigate={noop}>
        A chip that is a link
      </ChipLink>
      <RevealToggle open={open} onToggle={() => setOpen((v) => !v)}>
        {open ? 'Hide archived' : 'Archived (3)'}
      </RevealToggle>
      <div className="w-full max-w-md">
        <LinkRow
          title="Roadmap draft"
          caption="docs.example.com"
          href="https://example.com"
          actions={<span>⋯</span>}
        />
      </div>
      <span className="text-note text-ink2">
        isPlainClick tells a plain click (stay in the app) from ctrl/cmd click (new tab).
      </span>
    </div>
  )
}

export const actions: Group = {
  id: 'actions',
  title: 'Buttons, choices and links',
  intro:
    'What a person presses. The look is shared; what each is for is up to the app. The buttons here show a typical use.',
  entries: [
    {
      id: 'button',
      title: 'Button',
      covers: ['Button', 'ButtonVariant'],
      kind: 'common',
      use: 'A text button, with an optional icon; five looks: primary, large, small, link and icon-only (a small square with a soft border).',
      typical:
        'primary for the one main action of a form, small for actions on rows and toolbars, link for a quiet "Discard", icon for Close',
      example: Buttons,
      code: '<Button icon="add" variant="small" onClick={add}>{labels.add}</Button>',
    },
    {
      id: 'confirm-button',
      title: 'Confirm button',
      covers: ['ConfirmButton'],
      kind: 'specific',
      use: 'A button that asks before it acts: the first click arms it, a bar starts full and empties right to left, and a second click before it is empty confirms. Esc or time disarms it.',
      when: 'the action cannot be undone (delete, remove, disconnect) and a dialog would be too heavy.',
      avoid:
        'actions that can be undone, or a destructive action inside a long flow that already asks.',
      example: Confirm,
    },
    {
      id: 'copy-button',
      title: 'Copy button',
      covers: ['CopyButton'],
      kind: 'specific',
      use: 'Copies a text to the clipboard from an icon button; the icon turns into a tick for a moment, and the tooltip says it worked or failed. The app passes all three words.',
      when: 'a short value (an email, a path, an id) is worth copying.',
      example: () => (
        <CopyButton text="hello" label="Copy" copiedLabel="Copied" failedLabel="Could not copy" />
      ),
    },
    {
      id: 'segmented',
      title: 'Segmented choice',
      covers: ['Segmented', 'SegmentOption'],
      kind: 'common',
      use: 'One choice among a few, on one line; each segment says what it is and what it means now.',
      typical: 'choosing which time zone is the active one',
      example: Segments,
    },
    {
      id: 'filter',
      title: 'Filter chips',
      covers: ['FilterBar', 'FilterChip'],
      kind: 'common',
      use: 'A row of chips that filter a list; the active one is filled, a dashed one adds a choice, and one can be a real on/off switch.',
      example: Filters,
    },
    {
      id: 'links',
      title: 'Links',
      covers: [
        'TextLink',
        'NameLink',
        'MoreLink',
        'ChipLink',
        'RevealToggle',
        'LinkRow',
        'isPlainClick',
      ],
      kind: 'common',
      use: 'Links that stay inside the app on a plain click and open a new tab on ctrl or cmd click: in text, as a name, as a quiet "see more", on a chip, as a row with a caption. A reveal toggle shows or hides a folded list.',
      example: Links,
      code: 'onClick={(e) => isPlainClick(e) && (e.preventDefault(), navigate(href))}',
    },
  ],
}
