import { useState } from 'react'
import {
  Book,
  Button,
  DoneMark,
  DoneProgress,
  DoneToggle,
  HangingTag,
  Monogram,
  Numeral,
  NotebookPage,
  Odometer,
  Paragraph,
  ProgressRing,
  Tape,
  Vignette,
  type VignetteName,
  flySlip,
} from '../../src/index.ts'
import type { Group } from '../registry.ts'

function Count() {
  const [n, setN] = useState(3)
  return (
    <div className="flex items-center gap-4 text-2xl">
      <Odometer value={n} />
      <Button variant="small" onClick={() => setN(n + 1)}>
        +1
      </Button>
      <Button variant="small" onClick={() => setN(Math.max(0, n - 1))}>
        −1
      </Button>
    </div>
  )
}

function Flight() {
  return (
    <div className="flex items-center justify-between gap-8">
      <Button
        onClick={(e) => {
          const from = e.currentTarget
          flySlip(from, document.getElementById('flight-target'))
        }}
      >
        Send a slip
      </Button>
      <span
        id="flight-target"
        className="rounded-lg border border-line bg-raised px-3 py-1.5 text-note"
      >
        Target
      </span>
    </div>
  )
}

function Done() {
  const [done, setDone] = useState(false)
  return (
    <div className="flex items-center gap-6">
      <DoneToggle
        done={done}
        onToggle={() => setDone(!done)}
        markDoneLabel="Mark done"
        markNotDoneLabel="Mark not done"
      />
      <DoneMark done />
      <DoneMark done={false} />
      <ProgressRing done={3} total={5} />
      <ProgressRing done={2} total={4} compact />
      <DoneProgress done={1} total={3} />
      <Numeral tile>3</Numeral>
      <Numeral>7</Numeral>
    </div>
  )
}

function Materials() {
  return (
    <div className="flex flex-wrap items-start gap-6">
      <div className="relative w-48 rounded-lg bg-raised p-4 shadow-raised">
        <Tape className="absolute -top-2 left-4" />
        <Paragraph>A note held with tape.</Paragraph>
      </div>
      <HangingTag>A hanging tag</HangingTag>
      <NotebookPage className="w-60">
        <Paragraph>A page of a notebook: a thread, three holes.</Paragraph>
      </NotebookPage>
      <div className="flex items-end gap-2">
        <Book name="Alpha" />
        <Book name="Beta" />
      </div>
      <Monogram initials="AR" />
    </div>
  )
}

const names: VignetteName[] = ['inbox', 'focus', 'streams', 'people', 'review']

function Vignettes() {
  return (
    <div className="flex flex-wrap gap-6">
      {names.map((name) => (
        <div key={name} className="flex flex-col items-center gap-1 text-note">
          <Vignette name={name} />
          {name}
        </div>
      ))}
    </div>
  )
}

export const materials: Group = {
  id: 'materials',
  title: 'Materials and delights',
  intro:
    'The physical details: paper, tape, a thread, a book, a number that rolls, a slip that flies. Each one is rare or small on purpose, and calm. Under reduced motion they just change.',
  entries: [
    {
      id: 'odometer',
      title: 'Odometer',
      covers: ['Odometer'],
      kind: 'specific',
      use: 'A number that rolls to its new value like a mechanical counter: up when it grows, down when it shrinks.',
      when: 'a count the person can change or that changes as they work (a count of open things).',
      avoid: 'a number that updates on a timer or in a long list: it would never rest.',
      example: Count,
    },
    {
      id: 'fly-slip',
      title: 'Slip flight',
      covers: ['flySlip'],
      kind: 'specific',
      use: 'A small slip of paper that flies from one element to another, then the target pulses. Nothing happens under reduced motion or when an element is missing.',
      when: 'something the person just made lands somewhere they can see (a note goes to the inbox).',
      avoid: 'repeated actions in a row, and anything where the target is off screen.',
      example: Flight,
    },
    {
      id: 'done',
      title: 'Done mark, toggle, progress, numeral',
      covers: ['DoneMark', 'DoneToggle', 'DoneProgress', 'ProgressRing', 'Numeral'],
      kind: 'specific',
      use: 'The done check pops once when it turns done and is drawn like ink; the toggle is a button around it; a ring fills with progress; a numeral sits in plain or tile form.',
      when: 'a thing can be finished and the person finishes it by hand.',
      avoid: 'streaks, scores, anything that counts across days.',
      example: Done,
    },
    {
      id: 'paper',
      title: 'Tape, tag, notebook, book, monogram',
      covers: ['Tape', 'HangingTag', 'NotebookPage', 'Book', 'Monogram'],
      kind: 'specific',
      use: 'Paper things: a strip of tape, a tag hanging by a string, a page with a thread and holes, a small book with the initial of its name on the cover, a coin with initials.',
      when: 'a thing is a physical object in the story of the app (a note, a collection, a person).',
      avoid: 'stacking them on one surface: one material per surface.',
      example: Materials,
    },
    {
      id: 'vignette',
      title: 'Vignettes',
      covers: ['Vignette', 'VignetteName'],
      kind: 'specific',
      use: "Small line drawings for empty states. The five names (inbox, focus, streams, people, review) come from the app they were drawn for.",
      when: 'an empty page needs something to look at above its words.',
      example: Vignettes,
    },
  ],
}
