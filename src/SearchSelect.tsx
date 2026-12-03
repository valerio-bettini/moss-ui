import { type KeyboardEvent, type RefObject, useId, useMemo, useRef, useState } from 'react'
import { Icon } from './Icon.tsx'
import { TextField } from './Field.tsx'
import { ListOption, useActiveRowInView } from './ListOption.tsx'
import { Popover } from './Popover.tsx'
import { cx } from './cx.ts'
import {
  type SelectEntry,
  type SelectOption,
  selectEntries,
  startIndex,
  stepIndex,
} from './search-select.ts'
import { isNavKey } from './list-nav.ts'

function SelectRow(props: {
  entry: SelectEntry
  selected: boolean
  active: boolean
  onHover: () => void
  onChoose: () => void
}) {
  return (
    <ListOption
      active={props.active}
      selected={props.selected}
      muted={props.entry.value === null}
      onHover={props.onHover}
      onChoose={props.onChoose}
    >
      <span className="min-w-0 flex-1 truncate" data-value={props.entry.value ?? ''}>
        {props.entry.label}
      </span>
    </ListOption>
  )
}

/** The list: a search input and the rows that match, the focus staying in the input. */
function SearchList(props: {
  anchor: RefObject<HTMLElement | null>
  options: readonly SelectOption[]
  value: string | null
  clearLabel: string | undefined
  label: string
  searchLabel: string
  placeholder: string
  noMatchLabel: string
  onPick: (value: string | null) => void
  onClose: () => void
}) {
  const [query, setQuery] = useState('')
  const entries = useMemo(
    () => selectEntries(props.options, query, props.clearLabel),
    [props.options, query, props.clearLabel],
  )
  const [active, setActive] = useState(() => startIndex(entries, props.value))
  const box = useActiveRowInView(active)
  const id = useId()

  const choose = (entry: SelectEntry | undefined) => {
    if (!entry) return
    props.onPick(entry.value)
    props.onClose()
  }
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return
    if (event.key === 'Tab') {
      event.preventDefault()
      props.onClose()
    } else if (isNavKey(event.key)) {
      event.preventDefault()
      setActive(stepIndex(active, event.key, entries.length))
    } else if (event.key === 'Enter') {
      event.preventDefault() // never submits the form the select sits in
      choose(entries[active])
    }
  }

  return (
    <Popover
      anchor={props.anchor}
      onClose={props.onClose}
      boxRef={box}
      focus="input"
      data-testid="search-select-popover"
    >
      <TextField
        role="combobox"
        aria-label={props.searchLabel}
        aria-expanded
        aria-controls={`${id}-list`}
        autoComplete="off"
        placeholder={props.placeholder}
        value={query}
        className="mb-1"
        data-testid="search-select-input"
        onChange={(event) => {
          setQuery(event.target.value)
          setActive(0)
        }}
        onKeyDown={onKeyDown}
      />
      <div id={`${id}-list`} role="listbox" aria-label={props.label}>
        {entries.map((entry, index) => (
          <SelectRow
            key={entry.value ?? 'none'}
            entry={entry}
            selected={entry.value === props.value}
            active={index === active}
            onHover={() => setActive(index)}
            onChoose={() => choose(entry)}
          />
        ))}
        {entries.length === 0 && (
          <p className="px-2.5 py-1.5 text-note text-ink2">{props.noMatchLabel}</p>
        )}
      </div>
    </Popover>
  )
}

/**
 * A select with a search box, for a long list (the time zones): a field-like button with the
 * current choice (or the placeholder) that opens a list under it. Type to filter, Up, Down, Home
 * and End move, Enter chooses, Tab, Esc or a click outside close it. With `clearLabel` the first
 * row clears the choice (`onChange(null)`). `id` is the id a `FormField` label points at.
 */
export function SearchSelect(props: {
  id: string
  label: string
  options: readonly SelectOption[]
  value: string | null
  placeholder: string
  /** The accessible name of the search box, the hint inside it and the line shown when nothing matches. */
  searchLabel: string
  searchPlaceholder: string
  noMatchLabel: string
  clearLabel?: string | undefined
  disabled?: boolean | undefined
  'data-testid'?: string | undefined
  onChange: (value: string | null) => void
}) {
  const [open, setOpen] = useState(false)
  const anchor = useRef<HTMLDivElement>(null)
  const current = props.options.find((option) => option.value === props.value)
  return (
    <div ref={anchor}>
      <button
        id={props.id}
        type="button"
        disabled={props.disabled ?? false}
        title={current?.label}
        aria-haspopup="listbox"
        aria-expanded={open}
        data-testid={props['data-testid']}
        className={cx(
          'field flex cursor-pointer items-center gap-2 text-left disabled:cursor-default disabled:opacity-60',
          !current && 'text-ink2',
        )}
        onClick={() => setOpen((was) => !was)}
      >
        <span className="min-w-0 flex-1 truncate">{current?.label ?? props.placeholder}</span>
        <Icon name="expand" />
      </button>
      {open && (
        <SearchList
          anchor={anchor}
          options={props.options}
          value={props.value}
          clearLabel={props.clearLabel}
          label={props.label}
          searchLabel={props.searchLabel}
          placeholder={props.searchPlaceholder}
          noMatchLabel={props.noMatchLabel}
          onPick={props.onChange}
          onClose={() => setOpen(false)}
        />
      )}
    </div>
  )
}
