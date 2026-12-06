import { Icon, type IconSource } from './Icon.tsx'
import { cx } from './cx.ts'

export interface NavSection<T extends string> {
  id: T
  label: string
  icon: IconSource
}

const ITEM = 'flex items-center gap-2 text-left text-nav font-semibold'
const LAYOUTS = {
  side: {
    list: 'flex w-36 flex-none flex-col gap-0.5 self-start',
    on: 'rounded-lg border border-line-soft bg-raised px-2.5 py-2 text-ink shadow-card',
    off: 'rounded-lg border border-transparent px-2.5 py-2 text-ink2 hover:bg-sunken',
  },
  tabs: {
    list: 'mb-4 flex gap-1 overflow-x-auto border-b border-line-soft',
    on: '-mb-px whitespace-nowrap border-b-2 border-accent px-2.5 py-2 text-ink',
    off: '-mb-px whitespace-nowrap border-b-2 border-transparent px-2.5 py-2 text-ink2',
  },
} as const

/**
 * The sections of a dialog: a list at its left (`side`, with an icon each) or, when the room is
 * narrow, tabs above the content (`tabs`, no icons). One section shows at a time; each button has
 * the test id `<testId>-<id>`.
 */
export function SectionNav<T extends string>(props: {
  sections: readonly NavSection<T>[]
  current: T
  layout: 'side' | 'tabs'
  testId: string
  onSelect: (id: T) => void
}) {
  const styles = LAYOUTS[props.layout]
  return (
    <nav className={styles.list}>
      {props.sections.map((section) => {
        const on = section.id === props.current
        return (
          <button
            key={section.id}
            type="button"
            aria-pressed={on}
            data-testid={`${props.testId}-${section.id}`}
            className={cx(ITEM, on ? styles.on : styles.off)}
            onClick={() => props.onSelect(section.id)}
          >
            {props.layout === 'side' && <Icon name={section.icon} tone={on ? 'accent' : 'muted'} />}
            {section.label}
          </button>
        )
      })}
    </nav>
  )
}
