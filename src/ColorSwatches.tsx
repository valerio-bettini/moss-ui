import { CATEGORY_COLORS, type CategoryColor } from './theme/category-colors.ts'
import { Icon } from './Icon.tsx'
import { cx } from './cx.ts'
import { categoryStyle } from './category-color.ts'

const FOCUS =
  'peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink'
const SWATCH = `flex size-6 items-center justify-center rounded-xs text-surface ${FOCUS}`

/**
 * The picker of a Stream colour: the ten colours as swatches, one choice, a radio group. There is
 * no "None": pressing the chosen swatch again lets it go, and no colour is the neutral Stream.
 * `Tab` enters the group, the arrow keys move the choice. The chosen swatch holds a check, so the
 * choice never rests on colour alone; the colour name is the swatch's label.
 */
export function ColorSwatches(props: {
  /** Names the group and its radios (several pickers can share a page). */
  id: string
  label: string
  /** The swatches speak for themselves: the label stays as the group's accessible name only. */
  hideLabel?: boolean
  value: CategoryColor | null
  onChange: (color: CategoryColor | null) => void
  disabled?: boolean
}) {
  const choose = (color: CategoryColor | null) => () => props.onChange(color)
  return (
    <fieldset className="m-0 border-0 p-0" disabled={props.disabled ?? false}>
      <legend
        className={cx(
          props.hideLabel ? 'sr-only' : 'mb-1 block p-0 text-xs font-semibold text-ink2',
        )}
      >
        {props.label}
      </legend>
      <div className="flex flex-wrap items-center gap-1.5">
        {CATEGORY_COLORS.map((color) => (
          <label
            key={color}
            title={props.value === color ? `${color} (press again for no colour)` : color}
            className="cursor-pointer"
          >
            <input
              type="radio"
              name={props.id}
              className="peer sr-only"
              checked={props.value === color}
              onChange={choose(color)}
              // A radio that is already chosen fires no change: the press itself lets it go.
              onClick={() => {
                if (props.value === color) props.onChange(null)
              }}
            />
            <span className={cx(SWATCH, 'bg-category')} style={categoryStyle(color)}>
              {props.value === color && <Icon name="done" tone="inherit" />}
            </span>
            <span className="sr-only">{color}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}
