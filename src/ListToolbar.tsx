import type { ReactNode } from 'react'
import { Button } from './Button.tsx'

/**
 * The first row of a list page (Board, Streams, People): the page's own controls at the left (the
 * Stream filter, the search field) and, when the page can add something, an "Add" button at the
 * right that opens the same field as the `n` key. The page has no big title: the header says
 * where you are.
 */
export function ListToolbar(props: {
  children?: ReactNode
  add?: { label: string; onClick: () => void }
}) {
  return (
    <div className="mb-3 flex items-center justify-between gap-4">
      <div className="min-w-0 flex-1">{props.children}</div>
      {props.add && (
        <Button variant="small" icon="add" onClick={props.add.onClick}>
          {props.add.label}
        </Button>
      )}
    </div>
  )
}
