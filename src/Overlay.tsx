import type { ReactNode } from 'react'
import { Button } from './Button.tsx'
import { Card } from './Card.tsx'
import { Heading } from './Text.tsx'
import { cx } from './cx.ts'

const WIDTHS = { narrow: 'max-w-sm', wide: 'max-w-xl', large: 'max-w-3xl' } as const

/**
 * A modal layer over the page (one at a time). Clicking outside the card dismisses it. `narrow`
 * is the small panel of a short form, `large` a dialog with a navigation beside its content (Settings).
 */
export function Overlay(props: {
  label: string
  closeLabel: string
  width?: 'wide' | 'narrow' | 'large'
  onDismiss: () => void
  children: ReactNode
}) {
  return (
    <div className="fixed inset-0 z-10 flex items-start justify-center px-4 pb-8 pt-24">
      <button
        type="button"
        tabIndex={-1}
        aria-label={props.closeLabel}
        className="absolute inset-0 cursor-default bg-shade/30 backdrop-blur-xs"
        onClick={props.onDismiss}
      />
      <Card
        size="dialog"
        role="dialog"
        aria-modal="true"
        aria-label={props.label}
        lift="float"
        className={cx('relative max-h-full w-full overflow-y-auto', WIDTHS[props.width ?? 'wide'])}
      >
        {props.children}
      </Card>
    </div>
  )
}

/** The title of a modal with its Close button. */
export function ModalHeader(props: {
  title: string
  closeLabel: string
  closeTestId: string
  onClose: () => void
}) {
  return (
    <div className="mb-2 flex items-baseline justify-between gap-3">
      <Heading level={2} size="section">
        {props.title}
      </Heading>
      <Button icon="close" iconOnly data-testid={props.closeTestId} onClick={props.onClose}>
        {props.closeLabel}
      </Button>
    </div>
  )
}

/** One part of a modal: a rule that fades out above it and room around the title. */
export function ModalSection(props: { title: string; children: ReactNode }) {
  return (
    <section className="mt-5">
      <div aria-hidden="true" className="fade-rule mb-4" />
      <Heading level={3} size="column" className="mb-2">
        {props.title}
      </Heading>
      {props.children}
    </section>
  )
}

/** Buttons side by side at the right end of a row (the end of a form or a card). */
export function ButtonRow({ children }: { children: ReactNode }) {
  return <div className="mt-3 flex items-center justify-end gap-3">{children}</div>
}
