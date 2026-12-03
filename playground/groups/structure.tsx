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
  PageMain,
  Paragraph,
  RAIL_SURFACE,
  RAIL_WIDTH,
  RailColumns,
  SectionNav,
  SideColumns,
  Stepper,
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
              icon="focus"
              active={page === 'a'}
              hint="g a"
              onNavigate={() => setPage('a')}
            >
              One
            </NavItem>
            <NavItem
              href="#b"
              icon="inbox"
              active={page === 'b'}
              count={3}
              onNavigate={() => setPage('b')}
            >
              Two
            </NavItem>
            <NavDivider />
            <NavItem
              href="#c"
              icon="calendar"
              active={page === 'c'}
              onNavigate={() => setPage('c')}
            >
              Three
            </NavItem>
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
          <FooterLink href="#s" icon="settings" onNavigate={noop}>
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
  { id: 'one', label: 'One', icon: 'focus' },
  { id: 'two', label: 'Two', icon: 'calendar' },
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
        steps={[{ label: 'First' }, { label: 'Second', icon: 'calendar' }, { label: 'Third' }]}
        current={step}
        hint="A quiet hint line"
        onSelect={setStep}
      />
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
        'Footer',
        'FooterLink',
        'turnLogo',
      ],
      kind: 'common',
      use: 'AppShell stacks header, main and footer. The header has the logo wheel (turnLogo() turns it an eighth), the nav items (icon, active pill, key hint, count) and any control. PageMain gives a column of width page, reading, board or fill.',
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
  ],
}
