import type { ReactNode } from 'react'
import { Icon } from './Icon.tsx'
import { isPlainClick } from './links.ts'

/** A quiet accent link that leads on ("See on the Board →"): a plain click navigates in the app. */
export function MoreLink(props: { href: string; onNavigate: () => void; children: ReactNode }) {
  return (
    <a
      href={props.href}
      className="inline-flex items-center gap-1 whitespace-nowrap text-note font-semibold text-accent hover:underline"
      onClick={(event) => {
        if (!isPlainClick(event)) return
        event.preventDefault()
        props.onNavigate()
      }}
    >
      {props.children}
      <Icon name="next" tone="inherit" />
    </a>
  )
}
