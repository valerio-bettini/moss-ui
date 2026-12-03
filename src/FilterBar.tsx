import type { ReactNode } from 'react'

/** A row of filter chips, named for assistive technology and tests by `label`; no visible caption. */
export function FilterBar(props: { label: string; children: ReactNode }) {
  return (
    <fieldset className="flex flex-wrap items-center gap-2 border-0 p-0" aria-label={props.label}>
      {props.children}
    </fieldset>
  )
}
