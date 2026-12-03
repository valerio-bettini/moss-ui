import { DoneMark } from './DoneMark.tsx'
import { cx } from './cx.ts'

/**
 * The tick of an item as a real button: it marks the item done, or not done again, in one click.
 * The 28px target holds the 24px `DoneMark` without growing its row; it has its own focus ring and a
 * hover state (the circle warms to the done colour). The sr-only text is its name, for tests.
 */
export function DoneToggle({
  done,
  onToggle,
  markDoneLabel,
  markNotDoneLabel,
  className,
}: {
  done: boolean
  onToggle: () => void
  markDoneLabel: string
  markNotDoneLabel: string
  className?: string
}) {
  return (
    <button
      type="button"
      data-testid="done-toggle"
      data-done={done ? 'true' : 'false'}
      className={cx('done-toggle', className)}
      onClick={onToggle}
    >
      <DoneMark done={done} />
      <span className="sr-only">{done ? markNotDoneLabel : markDoneLabel}</span>
    </button>
  )
}
