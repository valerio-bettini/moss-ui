import type { ReactNode } from 'react'
import { isPlainClick } from './links.ts'

/** A Stream's name as a link: serif, underlined in the border colour. */
export function NameLink(props: { href: string; onNavigate: () => void; children: ReactNode }) {
  return (
    <a
      href={props.href}
      className="font-serif text-stream-name font-semibold underline decoration-line underline-offset-4"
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
