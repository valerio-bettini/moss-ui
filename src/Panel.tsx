import type { ReactNode } from 'react'
import { Button } from './Button.tsx'
import { Card } from './Card.tsx'
import { Heading } from './Text.tsx'

/**
 * Non-modal side panel with a title and a Close button. The body scrolls when it is taller than the
 * screen (its padding leaves room for the focus ring, which a scroll box would clip); the optional `footer` (the actions) stays at the bottom, always in view.
 */
export function Panel(props: {
  label: string
  /** Text, or an editable title that sits inside the heading. */
  title: ReactNode
  closeLabel: string
  onClose: () => void
  /** Actions kept at the bottom of the panel, outside the scrolling body. */
  footer?: ReactNode
  children: ReactNode
}) {
  return (
    <Card
      as="aside"
      aria-label={props.label}
      className="sticky top-sticky-top flex max-h-panel-max w-panel shrink-0 flex-col self-start"
    >
      <div className="mb-3 flex shrink-0 items-center justify-between">
        <Heading level={2} size="section" className="min-w-0 flex-1 pr-2">
          {props.title}
        </Heading>
        <Button icon="close" iconOnly onClick={props.onClose}>
          {props.closeLabel}
        </Button>
      </div>
      <div className="-mx-2 -my-1 flex min-h-0 flex-1 flex-col gap-2.5 overflow-y-auto px-2 py-1">
        {props.children}
      </div>
      {props.footer && (
        <div className="mt-3 flex shrink-0 gap-2 border-t border-line-soft pt-3">
          {props.footer}
        </div>
      )}
    </Card>
  )
}
