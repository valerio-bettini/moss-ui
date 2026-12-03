import { cx } from './cx.ts'

export interface SegmentOption<T extends string> {
  value: T
  label: string
  /** A smaller word after the label. */
  sub: string
}

/**
 * A choice of one among a few, as segments that each say what they are and what they mean now
 * (Primary, Berlin), on one line. `disabled` shows the chosen one dimmed and changes nothing. Each button
 * has the test id `<testId>-<value>`.
 */
export function Segmented<T extends string>(props: {
  options: readonly SegmentOption<T>[]
  value: T
  disabled?: boolean
  testId: string
  onChange: (value: T) => void
}) {
  return (
    <div className="flex gap-1 rounded-xl bg-sunken p-1 shadow-sunken">
      {props.options.map((option) => {
        const on = option.value === props.value
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={on}
            disabled={props.disabled}
            data-testid={`${props.testId}-${option.value}`}
            className={cx(
              'flex flex-1 items-baseline justify-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-semibold leading-tight disabled:opacity-60',
              on ? 'bg-raised text-accent shadow-card' : 'text-ink2',
            )}
            onClick={() => props.onChange(option.value)}
          >
            {option.label}
            <small className={cx('text-xs font-medium', on ? 'text-accent' : 'text-past')}>
              {option.sub}
            </small>
          </button>
        )
      })}
    </div>
  )
}
