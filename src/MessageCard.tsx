import { Button } from './Button.tsx'
import { Card } from './Card.tsx'
import { Heading } from './Text.tsx'

/** A calm message with one action, for a failed load or an unexpected error. */
export function MessageCard(props: { message: string; actionLabel: string; onAction: () => void }) {
  return (
    <Card size="message" role="alert" className="mx-auto mt-16 max-w-md text-center">
      <Heading level={2} size="section" className="mb-4">
        {props.message}
      </Heading>
      <Button onClick={props.onAction}>{props.actionLabel}</Button>
    </Card>
  )
}
