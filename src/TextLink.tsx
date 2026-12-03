import type { ReactNode } from 'react'
import { isPlainClick } from './links.ts'

/**
 * A link inside text, underlined in the border colour (the Stream of a meeting). `quiet` leaves the
 * underline for the pointer: the title of a task in a list, where every line is a link.
 */
export function TextLink(props: {
  href: string
  onNavigate: () => void
  quiet?: boolean
  children: ReactNode
}) {
  return (
    <a
      href={props.href}
      className={
        props.quiet
          ? 'decoration-line underline-offset-3 hover:underline'
          : 'underline decoration-line underline-offset-3'
      }
      onClick={(event) => {
        if (!isPlainClick(event)) return
        event.preventDefault()
        props.onNavigate()
      }}
    >
      {props.children}
    </a>
  )
}
