import { Calendar, Flag, Trash2 } from 'lucide-react'
import {
  CATEGORY_BAR,
  CATEGORY_COLORS,
  CATEGORY_EDGE,
  CATEGORY_TINT,
  CategoryChip,
  CategoryPickChip,
  Chip,
  ColorDot,
  CountBadge,
  DueDot,
  Heading,
  ICON_NAMES,
  Icon,
  InlineRef,
  KeyHint,
  KeyHints,
  Monogram,
  OrderBadge,
  Paragraph,
  PersonChip,
  Signal,
  StatusIndicator,
  SubCategoryChip,
  Tag,
  categoryStyle,
  cx,
} from '../../src/index.ts'
import type { Group } from '../registry.ts'

function Chips() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Chip>Neutral</Chip>
      <Chip icon={Calendar}>With an icon</Chip>
      <Chip small>Small</Chip>
      <Chip categoryColor="teal">Teal</Chip>
      <CategoryChip name="A category" color="plum" />
      <CategoryPickChip label="Pick one" categoryColor="olive" />
      <PersonChip>Ada R.</PersonChip>
      <PersonChip onRemove={() => {}} removeLabel="Remove">
        Removable
      </PersonChip>
      <Tag>Led</Tag>
    </div>
  )
}

function SubCategoryChips() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        {CATEGORY_COLORS.map((color) => (
          <SubCategoryChip key={color} color={color}>
            {color}
          </SubCategoryChip>
        ))}
        <SubCategoryChip color={null}>neutral</SubCategoryChip>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <SubCategoryChip color="teal">normal</SubCategoryChip>
        <SubCategoryChip color="teal" selected>
          selected
        </SubCategoryChip>
        <SubCategoryChip color="plum" onRemove={() => {}} removeLabel="Remove">
          removable
        </SubCategoryChip>
        <SubCategoryChip color="ochre" selected onRemove={() => {}} removeLabel="Remove">
          selected removable
        </SubCategoryChip>
      </div>
      <div className="flex flex-col gap-2 rounded-md border border-line-soft bg-surface p-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <PersonChip>Ada R.</PersonChip>
          <CategoryChip name="Design" color="teal" />
          <SubCategoryChip color="teal">typography</SubCategoryChip>
          <SubCategoryChip color="teal" onRemove={() => {}} removeLabel="Remove">
            spacing
          </SubCategoryChip>
        </div>
        <p className="text-note text-ink">
          Notes with <PersonChip>Ada R.</PersonChip> on <CategoryChip name="Design" color="indigo" />{' '}
          about{' '}
          <SubCategoryChip color="indigo" selected>
            hierarchy
          </SubCategoryChip>{' '}
          and <SubCategoryChip color="indigo">rhythm</SubCategoryChip>.
        </p>
        <div className="flex flex-wrap items-center gap-1.5 grayscale">
          <PersonChip>Ada R.</PersonChip>
          <CategoryChip name="Design" color="teal" />
          <SubCategoryChip color="teal">typography</SubCategoryChip>
          <SubCategoryChip color="teal" selected>
            selected
          </SubCategoryChip>
        </div>
      </div>
    </div>
  )
}

function Marks() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <span className="flex items-center gap-2">
        Inbox <CountBadge>4</CountBadge>
      </span>
      <OrderBadge>1</OrderBadge>
      <OrderBadge muted>2</OrderBadge>
      <span className="flex items-center gap-1">
        due <DueDot />
      </span>
      <StatusIndicator state="up" label="Connected" />
      <StatusIndicator state="checking" label="Checking" />
      <StatusIndicator state="down" label="Not connected" />
      <Monogram initials="AR" />
      <Monogram initials="LM" size="lg" />
      <ColorDot color="rose" />
      <ColorDot color={null} />
      <KeyHint>n</KeyHint>
    </div>
  )
}

function Signals() {
  return (
    <div className="flex flex-col gap-1">
      <Signal tone="blocked" icon={Flag}>
        Blocked
      </Signal>
      <Signal tone="recheck">Recheck due Mon 16 Nov</Signal>
      <Signal tone="done">Done</Signal>
      <Signal tone="muted">Waiting on Ada R.</Signal>
      <Paragraph>
        Written <InlineRef known>#a-known-reference</InlineRef> and{' '}
        <InlineRef known={false}>#an-unknown-one</InlineRef> in a text.
      </Paragraph>
      <KeyHints
        hints={[
          ['j k', 'move'],
          ['Enter', 'open'],
          [null, 'no key yet'],
        ]}
      />
    </div>
  )
}

function ClassHelpers() {
  const style = categoryStyle('indigo')
  return (
    <div className="flex flex-wrap gap-3 text-note">
      <div className={cx('rounded-lg border px-3 py-2', CATEGORY_TINT)} style={style}>
        CATEGORY_TINT
      </div>
      <div
        className={cx('rounded-lg border border-line bg-raised px-4 py-2', CATEGORY_BAR)}
        style={style}
      >
        CATEGORY_BAR
      </div>
      <div
        className={cx('rounded-lg border border-line bg-raised px-3 py-2', CATEGORY_EDGE)}
        style={style}
      >
        CATEGORY_EDGE
      </div>
    </div>
  )
}

function Icons() {
  return (
    <div className="flex flex-col gap-3">
      <ul className="grid grid-cols-3 gap-2 sm:grid-cols-5 lg:grid-cols-6">
        {ICON_NAMES.map((name) => (
          <li key={name} className="flex items-center gap-2 text-note">
            <Icon name={name} />
            <code>{name}</code>
          </li>
        ))}
      </ul>
      <p className="flex flex-wrap items-center gap-3 text-note">
        <Icon name={Calendar} />
        <Icon name={Flag} tone="accent" />
        <Icon name={Trash2} tone="blocked" />
        <code>{'<Icon name={Calendar} />'}</code> any icon of lucide-react
      </p>
    </div>
  )
}

function Headings() {
  return (
    <div className="flex flex-col gap-1">
      {(['page', 'lead', 'block', 'section'] as const).map((size) => (
        <Heading key={size} level={2} size={size}>
          Heading, {size}
        </Heading>
      ))}
    </div>
  )
}

export const signs: Group = {
  id: 'signs',
  title: 'Chips, signs and text',
  intro:
    'Small things that say something: a name on a tint, a count, a state, a word in a signal colour. A colour is never the only signal: a word or an icon always comes with it.',
  entries: [
    {
      id: 'chips',
      title: 'Chips',
      covers: ['Chip', 'CategoryChip', 'CategoryPickChip', 'PersonChip', 'Tag'],
      kind: 'common',
      use: 'A label in a pill: neutral, with an icon, small, tinted in a category colour, a person (soft clay tint, optionally removable), or a stronger tag for the kind of a thing.',
      typical: 'a Stream on a card, a person on a note, "Led" on a contribution',
      example: Chips,
    },
    {
      id: 'sub-category-chip',
      title: 'Sub-category chip',
      covers: ['SubCategoryChip'],
      kind: 'specific',
      use: 'A sub-category belonging to a category: rectangular with small corners, a 1.5px border in the category colour, a solid dot before the label and a neutral surface so it stands apart from CategoryChip and PersonChip even without colour.',
      when: 'an item belongs to a category and sits beside CategoryChip and PersonChip, read-only or removable (with onRemove and removeLabel) and optionally marked selected.',
      avoid: 'using it as a clickable filter toggle (use FilterChip instead).',
      example: SubCategoryChips,
      code: '<SubCategoryChip color="teal">typography</SubCategoryChip>',
    },
    {
      id: 'marks',
      title: 'Counts, badges, dots and status',
      covers: [
        'CountBadge',
        'OrderBadge',
        'DueDot',
        'StatusIndicator',
        'Monogram',
        'ColorDot',
        'KeyHint',
      ],
      kind: 'common',
      use: 'A count beside a label, a number in a circle, a small dot for "look again", a status dot with a tooltip reachable by focus, initials on a coin, a colour dot, a keycap.',
      example: Marks,
    },
    {
      id: 'signals',
      title: 'Signals, references and key hints',
      covers: ['Signal', 'InlineRef', 'KeyHints'],
      kind: 'common',
      use: 'Short status text in a signal colour, always a word and optionally an icon. A reference written in a text is a link when it is known and plain when not. Key hints say the keys of a list once, in a quiet line.',
      example: Signals,
    },
    {
      id: 'category-classes',
      title: 'Category colour helpers',
      covers: ['categoryStyle', 'CATEGORY_BAR', 'CATEGORY_TINT', 'CATEGORY_EDGE', 'cx'],
      kind: 'behaviour',
      use: 'categoryStyle points --category at one colour; the three class strings draw it as a tint, a bar on the left edge or an edge on top. cx joins class names.',
      when: 'you build your own element that must take a category colour like a Card does.',
      example: ClassHelpers,
      code: "<div className={cx(CATEGORY_BAR, 'rounded-lg border')} style={categoryStyle(color)} />",
    },
    {
      id: 'icons',
      title: 'Icons',
      covers: ['Icon', 'IconName', 'IconSource', 'IconComponent', 'ICON_NAMES'],
      kind: 'common',
      use: 'A line icon in the theme: its size, thin stroke and the colour of the text around it. Any icon of lucide-react is passed as a component (<Icon name={Calendar} />); a few built-in names (add, close, done…) are the ones the components of this package draw themselves. Every `icon` prop of the other pieces takes either.',
      avoid: 'drawing an svg of your own beside text: the measures and the tone of an icon come from Icon.',
      example: Icons,
    },
    {
      id: 'headings',
      title: 'Headings and paragraphs',
      covers: ['Heading', 'Paragraph'],
      kind: 'common',
      use: 'Serif headings in four sizes (page, lead, block, section) and a paragraph in the secondary ink. The level (1 to 3) is the document structure; the size is the look.',
      example: Headings,
    },
  ],
}
