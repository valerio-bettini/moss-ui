import type { ReactNode } from 'react'
import { Icon, type IconSource } from './Icon.tsx'
import { OrderBadge } from './OrderBadge.tsx'
import { cx } from './cx.ts'

/**
 * The steps of a guided flow (Week start): a numbered badge and a label each, the current one
 * in full colour, then an optional `hint`. Each step is a button that goes
 * to it. A step may carry an icon after its number.
 */
export function Stepper(props: {
  steps: { label: string; icon?: IconSource }[]
  current: number
  /** A quiet line beside the steps (what can be skipped, which key leaves): the app writes it. */
  hint?: ReactNode
  onSelect: (index: number) => void
}) {
  return (
    <div className="mb-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
      <ol className="flex flex-wrap gap-x-2 gap-y-1">
        {props.steps.map(({ label, icon }, index) => (
          <li key={label}>
            <button
              type="button"
              aria-current={index === props.current ? 'step' : undefined}
              className={cx(
                'flex cursor-pointer items-center gap-2 rounded-pill border px-3.5 py-1.5 transition-colors',
                index === props.current
                  ? 'border-line-soft bg-raised shadow-card'
                  : 'border-transparent hover:bg-sunken/60',
              )}
              onClick={() => props.onSelect(index)}
            >
              <OrderBadge muted={index !== props.current}>{index + 1}</OrderBadge>
              {icon && <Icon name={icon} tone={index === props.current ? 'accent' : 'muted'} />}
              <span className={cx('font-strong', index !== props.current && 'text-past')}>
                {label}
              </span>
            </button>
          </li>
        ))}
      </ol>
      {props.hint && <span className="text-xs text-past">{props.hint}</span>}
    </div>
  )
}
