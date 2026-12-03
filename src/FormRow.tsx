import type { ReactNode } from 'react'

/**
 * One setting: its label and a short help at the left, its control at the right. Rows of a pane
 * are separated by a soft rule.
 */
export function FormRow(props: { label: ReactNode; help?: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-2 items-center gap-x-5 gap-y-1.5 border-t border-line-soft py-3 first:border-t-0">
      <div>
        <div className="font-semibold">{props.label}</div>
        {props.help && <p className="mt-0.5 text-note text-ink2">{props.help}</p>}
      </div>
      <div className="flex min-w-0 flex-col items-start gap-1.5">{props.children}</div>
    </div>
  )
}
