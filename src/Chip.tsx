import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from 'react'
import { isCategoryColor, type CategoryColor } from './theme/category-colors.ts'
import { Icon, type IconSource } from './Icon.tsx'
import { ColorDot } from './ColorDot.tsx'
import { cx } from './cx.ts'
import { CATEGORY_TINT, categoryStyle } from './category-color.ts'

/** The font is set here, not inherited: a pill inside a serif title (a goal) reads like every other pill. */
const CHIP_TEXT = 'max-w-full whitespace-nowrap font-sans text-xs'
const CHIP_BASE = `${CHIP_TEXT} border font-normal`
const CHIP = `${CHIP_BASE} rounded-pill`
const ROOMY = 'px-2 leading-5'
/** The small size: a pill in a row of pills (the people of a card). */
const SMALL = 'px-1.5 leading-4'
const NEUTRAL = 'border-line bg-surface text-ink2'
/** A person: a soft clay tint in a full pill, since people have no colour of their own. */
export const PERSON_TINT = 'rounded-full border-pill-progress-ink/25 bg-pill-progress text-ink'
const SOFT_CHOSEN = 'border-accent bg-accent-soft text-ink'

/**
 * Label chip, for example a Stream name on a card; an `icon` goes before the label. With a
 * Stream `color` it is tinted in that colour; without one it stays neutral. `person` tints it
 * for a Person; `small` is the size for a row of pills.
 */
export function Chip({
  icon,
  person,
  small,
  categoryColor,
  className,
  style,
  children,
  ...rest
}: HTMLAttributes<HTMLSpanElement> & {
  icon?: IconSource
  person?: boolean
  small?: boolean
  categoryColor?: CategoryColor | null | undefined
}) {
  const base = cx(
    CHIP_BASE,
    !person && 'rounded-pill',
    small ? SMALL : ROOMY,
    categoryColor ? CATEGORY_TINT : person ? PERSON_TINT : NEUTRAL,
  )
  const tint = { ...categoryStyle(categoryColor), ...style }
  if (!icon) {
    return (
      <span className={cx(base, 'inline-block truncate', className)} style={tint} {...rest}>
        {children}
      </span>
    )
  }
  return (
    <span className={cx(base, 'inline-flex items-center gap-1', className)} style={tint} {...rest}>
      <Icon name={icon} />
      <span className="truncate">{children}</span>
    </span>
  )
}

/**
 * A Stream on a card, a row, a heading or a goal's text: its name, tinted when coloured, never a
 * hash (also for a `#slug` written in a text).
 */
export function CategoryChip({
  name,
  color,
  className,
}: {
  name: string
  color?: CategoryColor | null | undefined
  className?: string
}) {
  if (!color) {
    return (
      <Chip categoryColor={color} className={className}>
        {name}
      </Chip>
    )
  }
  return (
    <span
      className={cx(
        CHIP_TEXT,
        'category-chip leading-5 bg-category-tint text-ink inline-block truncate',
        className,
      )}
      style={categoryStyle(color)}
    >
      {name}
    </span>
  )
}

/**
 * A Stream as a button chip (the meeting row): just its name on the Stream tint (no dot), the
 * same height as `Chip`; a long name is cut with an ellipsis. Neutral without a colour.
 */
export function CategoryPickChip({
  label,
  categoryColor,
  className,
  type = 'button',
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  label: string
  categoryColor: CategoryColor | null | undefined
}) {
  const tone = categoryColor ? CATEGORY_TINT : NEUTRAL
  const classes = cx(CHIP, ROOMY, tone, 'inline-flex cursor-pointer items-center', className)
  return (
    <button type={type} className={classes} style={categoryStyle(categoryColor)} {...rest}>
      <span className="truncate">{label}</span>
    </button>
  )
}

/**
 * A Person on a note or a table: the `owner` icon and their name, in the soft person tint. With
 * `onRemove` a small close button ends the chip (its text is `removeLabel`; `removing` disables it
 * while the change is saved).
 */
export function PersonChip({
  children,
  onRemove,
  removeLabel,
  removing,
}: {
  children: ReactNode
  onRemove?: () => void
  removeLabel?: string
  removing?: boolean
}) {
  if (!onRemove) {
    return (
      <Chip icon="user" person>
        {children}
      </Chip>
    )
  }
  return (
    <span className={cx(CHIP_BASE, ROOMY, PERSON_TINT, 'inline-flex items-center gap-1 pr-1.5')}>
      <Icon name="user" />
      <span className="truncate">{children}</span>
      <button
        type="button"
        title={removeLabel}
        disabled={removing}
        className="inline-flex cursor-pointer items-center rounded-full text-ink2 hover:text-ink disabled:cursor-default disabled:opacity-60"
        onClick={onRemove}
      >
        <Icon name="close" tone="inherit" />
        <span className="sr-only">{removeLabel}</span>
      </button>
    </span>
  )
}

/**
 * A sub-category belonging to a category, distinct in shape from pill chips: rectangular with small
 * corners, a 1.5px border in the category colour, a solid dot before the label and a neutral
 * surface. With `onRemove` a small close button ends the chip (`removeLabel` comes from the app;
 * `removing` disables it while the change is saved). `selected` marks it as chosen.
 */
export function SubCategoryChip({
  color,
  selected,
  onRemove,
  removeLabel,
  removing,
  className,
  style,
  children,
  ...rest
}: Omit<HTMLAttributes<HTMLSpanElement>, 'color'> & {
  color?: CategoryColor | null | undefined
  selected?: boolean
  onRemove?: () => void
  removeLabel?: string
  removing?: boolean
}) {
  const validColor = isCategoryColor(color) ? color : null
  const tint = { ...categoryStyle(validColor), ...style }
  return (
    <span
      data-coloured={validColor ? 'true' : undefined}
      data-selected={selected ? 'true' : undefined}
      className={cx(
        'sub-category-chip inline-flex max-w-full items-center gap-1.5 whitespace-nowrap font-sans text-xs',
        ROOMY,
        selected ? 'font-semibold' : 'font-normal',
        onRemove && 'pr-1',
        className,
      )}
      style={tint}
      {...rest}
    >
      <span
        aria-hidden="true"
        className={cx(
          'inline-block size-2 shrink-0 rounded-full',
          validColor ? 'bg-category' : 'bg-ink2/40',
        )}
      />
      <span className="truncate">{children}</span>
      {onRemove && (
        <button
          type="button"
          title={removeLabel}
          disabled={removing}
          className="inline-flex cursor-pointer items-center rounded-xs text-ink2 hover:text-ink disabled:cursor-default disabled:opacity-60"
          onClick={onRemove}
        >
          <Icon name="close" tone="inherit" />
          <span className="sr-only">{removeLabel}</span>
        </button>
      )}
    </span>
  )
}

/** Tag: the kind of a thing in a word (Led, Enabled), stronger than a Chip and drawn in the ink. */
export function Tag({ className, ...rest }: HTMLAttributes<HTMLSpanElement>) {
  const base =
    'inline-block whitespace-nowrap rounded-pill border border-ink2 px-2 text-xs font-semibold leading-5 text-ink'
  return <span className={cx(base, className)} {...rest} />
}

/** Filter chip: a toggle button; `active` fills it, `dashed` marks an "add" chip. */
export function FilterChip({
  active,
  dashed,
  soft,
  asSwitch,
  categoryColor,
  className,
  type = 'button',
  children,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  active?: boolean
  dashed?: boolean
  /** It is an on/off switch (role `switch`, `active` is its state) rather than a pressed toggle. */
  asSwitch?: boolean
  /** The chosen state is a soft tint (people) instead of the filled ink. */
  soft?: boolean
  /** A Stream colour: a dot of it goes before the label. */
  categoryColor?: CategoryColor | null | undefined
}) {
  const chosen = soft ? SOFT_CHOSEN : 'border-ink bg-ink text-surface'
  const tone = active ? chosen : 'border-line text-ink2 hover:bg-sunken hover:text-ink'
  const classes = cx(
    'cursor-pointer rounded-pill border px-2.5 py-chip-y text-note transition-colors',
    categoryColor && 'inline-flex items-center gap-1.5',
    tone,
    dashed && 'border-dashed',
    className,
  )
  return (
    <button
      type={type}
      {...(asSwitch
        ? { role: 'switch', 'aria-checked': Boolean(active) }
        : { 'aria-pressed': active })}
      className={classes}
      {...rest}
    >
      {categoryColor && <ColorDot color={categoryColor} />}
      {children}
    </button>
  )
}

/**
 * Keyboard key hint. `inverse` is for one drawn on the accent of a primary button; `quiet` is the
 * hint a button carries after its label: smaller type, no border, softer than the label (the
 * colour is the button's own, so it fits any variant; `Button` draws it for its `hint`).
 */
export function KeyHint({
  inverse,
  quiet,
  className,
  ...rest
}: HTMLAttributes<HTMLElement> & { inverse?: boolean; quiet?: boolean }) {
  if (quiet) {
    return <kbd className={cx('text-key-hint font-normal opacity-70', className)} {...rest} />
  }
  const tone = inverse
    ? 'border-surface bg-transparent text-surface'
    : 'border-line-soft bg-surface text-ink2 shadow-key'
  return (
    <kbd
      className={cx('rounded-xs border px-1.5 text-xs font-semibold', tone, className)}
      {...rest}
    />
  )
}
