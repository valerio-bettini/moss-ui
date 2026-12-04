import { useRef, useState } from 'react'
import {
  Button,
  ButtonRow,
  ModalHeader,
  ModalSection,
  NoteSlip,
  Overlay,
  Paragraph,
  Popover,
  Toast,
  closeTopLayer,
  useEscapeLayer,
} from '../../src/index.ts'
import type { Group } from '../registry.ts'

function Modal() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open a modal</Button>
      {open && (
        <Overlay label="Demo" closeLabel="Close" width="narrow" onDismiss={() => setOpen(false)}>
          <ModalHeader
            title="A modal"
            closeLabel="Close"
            closeTestId="demo-close"
            onClose={() => setOpen(false)}
          />
          <Paragraph>Esc closes it, and so does a click on the veil.</Paragraph>
          <ModalSection title="A section">
            <Paragraph>Under a rule that fades out.</Paragraph>
          </ModalSection>
          <ButtonRow>
            <Button variant="link" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setOpen(false)}>Done</Button>
          </ButtonRow>
        </Overlay>
      )}
    </>
  )
}

function Pop() {
  const anchor = useRef<HTMLSpanElement>(null)
  const [open, setOpen] = useState(false)
  return (
    <>
      <span ref={anchor} className="inline-block">
        <Button onClick={() => setOpen((o) => !o)}>Toggle a popover</Button>
      </span>
      {open && (
        <Popover anchor={anchor} onClose={() => setOpen(false)}>
          <div className="p-3 text-note">
            A box under its anchor; Esc or a click outside closes it.
          </div>
        </Popover>
      )}
    </>
  )
}

function Slip() {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null)
  return (
    <>
      <Button
        onClick={(event) => setAnchor((prev) => (prev ? null : event.currentTarget))}
      >
        Peek at a note slip
      </Button>
      <NoteSlip
        anchor={anchor}
        color="teal"
        eyebrow="Defence"
        title="Tight attack coverage"
        onClose={() => setAnchor(null)}
      >
        Two players two metres under the hitter, ready to play the block rebound on the balls of
        their feet.
      </NoteSlip>
    </>
  )
}

function Toasts() {
  const [show, setShow] = useState<'info' | 'error' | null>(null)
  return (
    <div className="flex items-center gap-3">
      <Button onClick={() => setShow('info')}>Info</Button>
      <Button onClick={() => setShow('error')}>Error</Button>
      <Button variant="link" onClick={() => setShow(null)}>
        Hide
      </Button>
      {show && <Toast tone={show}>{show === 'info' ? 'Saved.' : 'Could not save.'}</Toast>}
    </div>
  )
}

function Layers() {
  const [on, setOn] = useState(false)
  useEscapeLayer(() => setOn(false), on)
  return (
    <div className="flex items-center gap-3">
      <Button onClick={() => setOn(true)}>Open a layer</Button>
      <span className="text-note text-ink2">{on ? 'Open: press Esc.' : 'Closed.'}</span>
      <Button variant="link" onClick={() => closeTopLayer()}>
        closeTopLayer()
      </Button>
    </div>
  )
}

export const layers: Group = {
  id: 'layers',
  title: 'Overlays and toasts',
  intro: 'Things that sit above the page. Esc closes only the topmost one.',
  entries: [
    {
      id: 'overlay',
      title: 'Modal',
      covers: ['Overlay', 'ModalHeader', 'ModalSection', 'ButtonRow'],
      kind: 'common',
      use: 'A dialog over a veil: a header with Close, sections under fading rules, a row of buttons at the end.',
      example: Modal,
    },
    {
      id: 'popover',
      title: 'Popover',
      covers: ['Popover', 'Placement', 'placePopover'],
      kind: 'common',
      use: 'A box anchored to an element, placed under it (or above when there is no room), closed by Esc or a click outside. placePopover only computes the position.',
      example: Pop,
    },
    {
      id: 'note-slip',
      title: 'Note slip',
      covers: ['NoteSlip'],
      kind: 'specific',
      use: 'A riveted paper slip with ruled lines anchored to an element, for reading a short description or reference note in place; Esc or a click outside closes it.',
      when: 'tapping a chip or compact item should reveal its full name and description without leaving the screen or opening a full modal.',
      avoid: 'interactive forms or multi-action menus (use Overlay or Popover instead).',
      example: Slip,
    },
    {
      id: 'toast',
      title: 'Toast',
      covers: ['Toast'],
      kind: 'specific',
      use: 'A strip of paper, stitched, with two domed rivets, that drops from the header and goes back up. Info or error tone.',
      when: 'a short fact about something that just happened (saved, copied, could not save) and nothing needs a click.',
      avoid: 'anything that needs a decision, and long messages.',
      example: Toasts,
    },
    {
      id: 'escape-layers',
      title: 'Escape layers',
      covers: ['useEscapeLayer', 'closeTopLayer'],
      kind: 'behaviour',
      use: 'A stack of open layers: Esc closes the one opened last. Register yours with useEscapeLayer; closeTopLayer is what the Esc key calls.',
      when: 'you add your own layer that must close with Esc after the ones above it.',
      example: Layers,
    },
  ],
}
