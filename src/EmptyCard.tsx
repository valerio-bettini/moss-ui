import { Button } from './Button.tsx'
import { Card } from './Card.tsx'
import { Heading, Paragraph } from './Text.tsx'

/** An empty state for a page: a title, a warm sentence and the one action that fills it. */
export function EmptyCard(props: {
  title: string
  text: string
  actionLabel: string
  onAction: () => void
}) {
  return (
    <Card size="empty" className="text-center">
      <Heading level={2} size="page" className="mb-1.5">
        {props.title}
      </Heading>
      <Paragraph className="mb-4 text-note">{props.text}</Paragraph>
      <Button onClick={props.onAction}>{props.actionLabel}</Button>
    </Card>
  )
}
