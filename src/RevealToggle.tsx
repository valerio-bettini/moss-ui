import type { ReactNode } from 'react'
import { Button } from './Button.tsx'

/** The quiet link that shows or hides a collapsed list ("Archived (3)", "Show archived"). */
export function RevealToggle(props: { open: boolean; onToggle: () => void; children: ReactNode }) {
  return (
    <Button
      variant="link"
      icon={props.open ? 'hide' : 'show'}
      aria-expanded={props.open}
      onClick={props.onToggle}
    >
      {props.children}
    </Button>
  )
}
