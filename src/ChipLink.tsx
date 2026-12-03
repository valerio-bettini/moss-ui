import type { ReactNode } from 'react'
import { isPlainClick } from './links.ts'

/**
 * A chip that is a real link (a Person on a note): a plain click navigates inside the app, and a
 * ctrl or cmd click opens the address in a new tab.
 */
export function ChipLink(props: { href: string; onNavigate: () => void; children: ReactNode }) {
  return (
    <a
      href={props.href}
      className="inline-flex max-w-full align-middle rounded-pill transition-opacity hover:opacity-80"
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
