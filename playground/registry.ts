import type { ReactNode } from 'react'

/**
 * How a piece is documented. `specific` pieces exist for one purpose: the entry says exactly when
 * to use them and when not to. `common` pieces (buttons, fields, cards) are shown with a typical use,
 * which is an example and not a rule. `behaviour` is code with no markup; `foundation` is the
 * theme, the tokens and the motion.
 */
export type Kind = 'specific' | 'common' | 'behaviour' | 'foundation'

export interface Entry {
  id: string
  title: string
  /** The exported names this entry documents (`index.ts`): the coverage test needs every export in one. */
  covers: string[]
  kind: Kind
  /** What it is for. */
  use: string
  /** The precise rule: when to reach for it (specific pieces). */
  when?: string
  /** When not to. */
  avoid?: string
  /** A typical use (common pieces): an example, not a rule. */
  typical?: string
  example?: () => ReactNode
  code?: string
}

export interface Group {
  id: string
  title: string
  intro: string
  entries: Entry[]
}
