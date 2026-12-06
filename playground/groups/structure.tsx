import { Calendar, Inbox, Library, Settings, Target } from 'lucide-react'
import { useState } from 'react'
import {
  AppShell,
  CenteredMain,
  Footer,
  FooterLink,
  Header,
  NavBar,
  NavDivider,
  NavItem,
  NavMenu,
  PageMain,
  Paragraph,
  RAIL_SURFACE,
  RAIL_WIDTH,
  RailColumns,
  SectionNav,
  SideColumns,
  ResizeHandle,
  Stepper,
  TimelineItem,
  Timeline,
  type DotConfig,
  type TimelineConfig,
  type PageWidth,
  turnLogo,
} from '../../src/index.ts'
import type { Group } from '../registry.ts'

const noop = () => {}

function Frame() {
  const [page, setPage] = useState('a')
  return (
    <div className="relative h-80 overflow-hidden rounded-xl border border-line">
      <AppShell>
        <Header name="App" mark={<span className="text-accent">✦</span>}>
          <NavBar label="Main">
            <NavItem
              href="#a"
              icon={Target}
              active={page === 'a'}
              hint="g a"
              onNavigate={() => setPage('a')}
            >
              One
            </NavItem>
            <NavItem
              href="#b"
              icon={Inbox}
              active={page === 'b'}
              count={3}
              onNavigate={() => setPage('b')}
            >
              Two
            </NavItem>
            <NavDivider />
            <NavItem
              href="#c"
              icon={Calendar}
              active={page === 'c'}
              onNavigate={() => setPage('c')}
            >
              Three
            </NavItem>
            <NavMenu
              label="Library"
              icon={Library}
              items={[
                { href: '#d', icon: Target, label: 'Four', active: page === 'd', onNavigate: () => setPage('d') },
                { href: '#e', icon: Inbox, label: 'Five', active: page === 'e', onNavigate: () => setPage('e') },
              ]}
            />
          </NavBar>
        </Header>
        <PageMain width={'reading' satisfies PageWidth}>
          <Paragraph>Header, main in a centred column, footer.</Paragraph>
          <button type="button" className="mt-2 text-note underline" onClick={() => turnLogo()}>
            turnLogo()
          </button>
        </PageMain>
        <Footer>
          <span>Left</span>
          <FooterLink href="#s" icon={Settings} onNavigate={noop}>
            Settings
          </FooterLink>
        </Footer>
      </AppShell>
    </div>
  )
}

function Centered() {
  return (
    <div className="h-32 rounded-xl border border-line">
      <CenteredMain>
        <Paragraph>CenteredMain: first-run screens.</Paragraph>
      </CenteredMain>
    </div>
  )
}

function Columns() {
  return (
    <div className="flex flex-col gap-6">
      <RailColumns side={<Paragraph>Rail (sunken, quiet)</Paragraph>}>
        <Paragraph>Main column</Paragraph>
      </RailColumns>
      <SideColumns side={<Paragraph>Side, panel width</Paragraph>}>
        <Paragraph>Main column</Paragraph>
      </SideColumns>
      <div className={`${RAIL_WIDTH} ${RAIL_SURFACE} p-3 text-note`}>
        RAIL_WIDTH + RAIL_SURFACE, for anything that must line up with the rail.
      </div>
    </div>
  )
}

const sections = [
  { id: 'one', label: 'One', icon: Target },
  { id: 'two', label: 'Two', icon: Calendar },
] as const

function Navs() {
  const [id, setId] = useState<'one' | 'two'>('one')
  const [step, setStep] = useState(0)
  return (
    <div className="flex flex-col gap-4">
      <SectionNav
        sections={sections}
        current={id}
        layout="tabs"
        testId="demo-nav"
        onSelect={setId}
      />
      <Stepper
        steps={[{ label: 'First' }, { label: 'Second', icon: Calendar }, { label: 'Third' }]}
        current={step}
        hint="A quiet hint line"
        onSelect={setStep}
      />
    </div>
  )
}

/** A block whose height is its duration: the bar at its foot is dragged to lengthen or shorten it. */
function Resizable() {
  const [minutes, setMinutes] = useState(30)
  const [live, setLive] = useState<number | null>(null)
  const size = live ?? minutes
  return (
    <div className="flex w-72 flex-col rounded-lg border border-line bg-surface shadow-card" style={{ minHeight: size * 4 }}>
      <div className="p-3 font-semibold">{`${Math.round(size / 5) * 5} min`}</div>
      <ResizeHandle
        className="mt-auto rounded-b-lg"
        label="Drag to change the duration"
        value={minutes}
        min={5}
        max={90}
        step={5}
        pxPerUnit={4}
        onDrag={setLive}
        onChange={setMinutes}
      />
    </div>
  )
}

/** What a timeline looks like is said once, when it is created: the kinds of dot and the axis. */
const DAY: TimelineConfig = {
  lead: '4rem',
  axis: { mode: 'progress', ahead: 'dashed' },
  dots: {
    default: { relief: true },
    over: { tone: 'quiet', size: 'sm' },
    next: { pulse: true },
    done: { icon: 'done' },
    planned: { variant: 'hollow' },
  },
}

function Steps() {
  const rows: {
    time: string
    text: string
    dot?: string | DotConfig
    over?: boolean
    note?: string
  }[] = [
    { time: '9:00', text: 'Over: a quiet small dot', dot: 'over', over: true },
    {
      time: '10:00',
      text: 'Over, with an icon',
      dot: 'done',
      over: true,
      note: 'A taller row: any height, any content.',
    },
    { time: '11:00', text: 'Next: the dot pulses', dot: 'next' },
    { time: '12:00', text: 'Ahead: the axis turns dashed' },
    { time: '13:00', text: 'A hollow dot', dot: 'planned' },
    {
      time: '14:00',
      text: 'Described on the spot',
      dot: { icon: Calendar, tone: 'accent', variant: 'hollow' },
    },
  ]
  return (
    <div className="flex flex-wrap gap-8">
      <Timeline config={DAY} className="w-80">
        {rows.map((row) => (
          <TimelineItem
            key={row.time}
            dot={row.dot}
            over={row.over}
            lead={<span className="font-semibold">{row.time}</span>}
            className="rounded-lg border-line-soft bg-raised"
          >
            {row.text}
            {row.note && <span className="text-xs text-ink2">{row.note}</span>}
          </TimelineItem>
        ))}
      </Timeline>
      <Timeline className="w-64">
        <TimelineItem>No config: a plain axis, flat dots</TimelineItem>
        <TimelineItem dot={{ variant: 'hollow' }}>Just dots and text</TimelineItem>
      </Timeline>
    </div>
  )
}

export const structure: Group = {
  id: 'structure',
  title: 'Page structure and navigation',
  intro:
    'The frame of an app: header with a logo that turns, navigation, a centred column, a footer, and columns.',
  entries: [
    {
      id: 'shell',
      title: 'App shell, header, navigation, footer',
      covers: [
        'AppShell',
        'PageMain',
        'PageWidth',
        'Header',
        'NavBar',
        'NavDivider',
        'NavItem',
        'NavMenu',
        'NavMenuItem',
        'Footer',
        'FooterLink',
        'turnLogo',
      ],
      kind: 'common',
      use: 'AppShell stacks header, main and footer. The header has the logo wheel (turnLogo() turns it an eighth), the nav items (icon, active pill, key hint, count) and any control. NavMenu groups several pages behind one item: it opens a list and, while one of its pages is open, shows the name of that page. PageMain gives a column of width page, reading, board or fill.',
      typical: 'every page; the wheel turns when something is captured',
      example: Frame,
    },
    {
      id: 'centered',
      title: 'Centered main',
      covers: ['CenteredMain'],
      kind: 'common',
      use: 'A main area that centres its content, for the first screen before the app has anything to show.',
      example: Centered,
    },
    {
      id: 'columns',
      title: 'Rail and side columns',
      covers: ['RailColumns', 'SideColumns', 'RAIL_SURFACE', 'RAIL_WIDTH'],
      kind: 'common',
      use: 'A main column with a sunken rail at its right, or with a side column of the panel width.',
      example: Columns,
    },
    {
      id: 'navs',
      title: 'Section nav and stepper',
      covers: ['SectionNav', 'NavSection', 'Stepper'],
      kind: 'common',
      use: 'Sections of one page as side links or tabs; a row of steps with the current one marked, any can be clicked.',
      typical: 'Settings sections; Week start steps',
      example: Navs,
    },
    {
      id: 'timeline',
      title: 'Timeline: axis, rows and dots',
      covers: [
        'Timeline',
        'TimelineItem',
        'TimelineDot',
        'TimelineConfig',
        'DotConfig',
        'AxisConfig',
      ],
      kind: 'specific',
      use: 'A vertical list of things in order on one axis: a dot for each row, the axis running through them and ending in a flat bar. Rows can be any height and hold anything; the axis and the dots share their measures, so a bigger dot or a taller row stays on the axis. What it looks like is said once, in `config` when the timeline is created: the kinds of dot rows can pick by name (solid or hollow, with or without an icon, three tones, three sizes, flat or in relief, pulsing), and whether the axis tells what is behind us (full) from what is ahead (light or dashed).',
      when: 'Things that happen one after another and are read top to bottom: a day, a history, steps. Put the kinds of dot in `config.dots` and let each row say `dot="over"`; mark finished rows `over` for the progress axis; give `config.lead` a width for a time or date before the dots; put your own look (border, background) on the item.',
      avoid:
        'A list with no order or no time, or a checklist: a hollow dot reads as a checkbox, so do not use it for a thing that is done. The dot carries no colour of a category.',
      typical:
        'The meetings of a day: the time as lead, a quiet small dot once one is over, a pulsing one for the next.',
      example: Steps,
    },
    {
      id: 'resize-handle',
      title: 'Resize handle',
      covers: ['ResizeHandle'],
      kind: 'specific',
      use: 'The bar at the bottom edge of a block whose height is its size, such as a duration on a timeline: dragged down it lengthens the block, up it shortens it, in steps; the arrow keys do the same. While it is dragged it reports the size now so the block follows the pointer, and on release it gives the size on the step.',
      when: 'A block on a time axis whose length the person sets by hand. Set the block\'s own height from the value (`pxPerUnit` pixels a unit) and from `onDrag` while dragging; keep the value in the app.',
      avoid:
        'A size that is typed or picked from a list (use a field), or a block that is resized from a corner or sideways: it only moves up and down.',
      typical: 'The length of an exercise in a training plan, in steps of five minutes.',
      example: Resizable,
    },
  ],
}
