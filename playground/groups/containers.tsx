import { TrendingUp } from 'lucide-react'
import {
  ActionBar,
  Button,
  Card,
  Column,
  DetailPane,
  DoneBand,
  DoneBandRow,
  EmptyCard,
  EyebrowSection,
  Invitation,
  MessageCard,
  PageHeader,
  Paragraph,
  Panel,
  SectionCard,
} from '../../src/index.ts'
import type { Group } from '../registry.ts'

const noop = () => {}

function Cards() {
  return (
    <div className="grid grid-cols-2 gap-3">
      <Card size="row">A row card</Card>
      <Card size="row" selected>
        Selected
      </Card>
      <Card size="row" categoryColor="teal">
        With a category bar
      </Card>
      <Card size="row" categoryColor="plum" categoryEdge="top">
        With a top edge
      </Card>
      <Card size="row" categoryColor="olive" tinted>
        Tinted
      </Card>
      <Card size="row" alert>
        Alert edge
      </Card>
      <Card size="row" lift="raised">
        Raised
      </Card>
      <Card size="row" lift="float" hoverLift>
        Float, lifts on hover
      </Card>
    </div>
  )
}

function Sections() {
  return (
    <div className="flex flex-col gap-3">
      <SectionCard title="A section" icon={TrendingUp} meta="This week">
        <Paragraph>Body of the card.</Paragraph>
      </SectionCard>
      <SectionCard title="Hero" hero>
        <Paragraph>The one card of a page that matters most.</Paragraph>
      </SectionCard>
      <EyebrowSection
        title="An eyebrow section"
        action={<Button variant="link">Action</Button>}
        rule
      >
        <Paragraph>Small caps title, no card around.</Paragraph>
      </EyebrowSection>
    </div>
  )
}

function Header() {
  return (
    <PageHeader
      title="A page"
      subtitle="One line that says what is here."
      aside={<Button variant="small">Aside</Button>}
    />
  )
}

function Empty() {
  return (
    <div className="flex flex-col gap-3">
      <EmptyCard
        title="Nothing here yet"
        text="A warm sentence, then the one action that fills it."
        actionLabel="Add one"
        onAction={noop}
      />
      <MessageCard message="Something went wrong." actionLabel="Try again" onAction={noop} />
      <Invitation>
        <span>An invitation: a quiet strip that asks for one thing.</span>
        <Button variant="small">Do it</Button>
      </Invitation>
    </div>
  )
}

function Boards() {
  return (
    <div className="grid grid-cols-2 gap-3">
      <Column title="A column" count={2} action={<Button variant="link">Collapse</Button>}>
        <Card size="row">One</Card>
        <Card size="row">Two</Card>
      </Column>
      <Column title="Drop target" count={0} dropActive>
        <Paragraph>Border turns accent while a card is dragged over.</Paragraph>
      </Column>
    </div>
  )
}

function Panels() {
  return (
    <div className="flex gap-4">
      <div className="relative h-72 w-96 overflow-hidden">
        <Panel
          label="Panel"
          title="Side panel"
          closeLabel="Close"
          onClose={noop}
          footer={<Button variant="small">Save</Button>}
        >
          <Paragraph>Sticky, with a footer kept outside the scrolling body.</Paragraph>
        </Panel>
      </div>
      <DetailPane label="Detail">
        <Card>A detail pane only sticks and scrolls its content.</Card>
      </DetailPane>
    </div>
  )
}

function Bands() {
  return (
    <div>
      <DoneBand>
        <DoneBandRow number={1} actions={<Button variant="link">Undo</Button>}>
          A finished thing
        </DoneBandRow>
        <DoneBandRow number={2}>Another</DoneBandRow>
      </DoneBand>
      <ActionBar>
        <Button variant="link">Cancel</Button>
        <Button>Save</Button>
      </ActionBar>
    </div>
  )
}

export const containers: Group = {
  id: 'containers',
  title: 'Surfaces and containers',
  intro:
    'Paper-like surfaces: a soft border and a layered shadow, a tint or an edge in a category colour, a lift when it is picked up.',
  entries: [
    {
      id: 'card',
      title: 'Card',
      covers: ['Card'],
      kind: 'common',
      use: 'The one surface. Sizes (table, flat, row, cell, panel, message, dialog, empty, board…) set padding and radius; props add a selected ring, a category bar or top edge, a tint, an alert edge, a lift.',
      typical: 'item rows, stream cards, the board cards, every panel',
      example: Cards,
    },
    {
      id: 'sections',
      title: 'Section cards and eyebrow sections',
      covers: ['SectionCard', 'EyebrowSection'],
      kind: 'common',
      use: 'A card with a title (and icon, meta, sub line), optionally the hero of the page; or a small-caps title over plain content with a rule.',
      typical: 'the cards of Today and Progress; the groups of Settings',
      example: Sections,
    },
    {
      id: 'page-header',
      title: 'Page header',
      covers: ['PageHeader'],
      kind: 'common',
      use: 'The title of a page with a subtitle and an aside; with a category colour it becomes a tinted band with a bar.',
      typical: 'the top of Streams, Stream and People',
      example: Header,
    },
    {
      id: 'empty',
      title: 'Empty, message and invitation',
      covers: ['EmptyCard', 'MessageCard', 'Invitation'],
      kind: 'common',
      use: 'An empty page that says what goes here and offers the one action that fills it; a calm error with one action; a quiet strip that invites a step.',
      avoid: 'celebrating or scolding: the texts stay warm and plain.',
      example: Empty,
    },
    {
      id: 'column',
      title: 'Column',
      covers: ['Column'],
      kind: 'specific',
      use: 'A sunken column with a title, a count and an optional action, made for cards that can be dropped in it.',
      when: 'you have a board of columns that take dragged cards.',
      avoid: 'a plain list: use Card rows.',
      example: Boards,
    },
    {
      id: 'panels',
      title: 'Panel and detail pane',
      covers: ['Panel', 'DetailPane'],
      kind: 'common',
      use: 'A side panel that sticks while the page scrolls, with a title, a close button and a footer outside the scroll; or a bare sticky pane for any content.',
      typical: 'the item panel beside a list',
      example: Panels,
    },
    {
      id: 'bands',
      title: 'Done band and action bar',
      covers: ['DoneBand', 'DoneBandRow', 'ActionBar'],
      kind: 'common',
      use: 'Finished things as slim lines under a fading rule; a bar of actions stuck to the bottom of a long form.',
      example: Bands,
    },
  ],
}
