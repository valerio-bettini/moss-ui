import { useEffect, useRef, useState } from 'react'
import { TextField } from './Field.tsx'
import { useEscapeLayer } from './layers.ts'
import { titleToSave } from './title-edit.ts'

const LOOK = 'font-serif font-semibold text-base'

/** The input of a title being edited: one save or one cancel per edit, whichever comes first. */
function TitleInput(props: {
  value: string
  label: string
  maxLength: number
  onSave: (value: string) => void
  onDone: () => void
  /** Select the whole text when the field opens, so typing replaces it. */
  selectAll: boolean
}) {
  const [draft, setDraft] = useState(props.value)
  const settled = useRef(false)
  const input = useRef<HTMLInputElement>(null)
  useEffect(() => {
    input.current?.focus()
    if (props.selectAll) input.current?.select()
  }, [props.selectAll])

  const finish = (save: boolean) => {
    // Enter unmounts the field, which can blur it as well: only the first one counts.
    if (settled.current) return
    settled.current = true
    const next = titleToSave(draft, props.value)
    if (save && next) props.onSave(next)
    props.onDone()
  }
  useEscapeLayer(() => finish(false))

  return (
    <TextField
      ref={input}
      aria-label={props.label}
      className={LOOK}
      value={draft}
      maxLength={props.maxLength}
      onChange={(event) => setDraft(event.target.value)}
      onBlur={() => finish(true)}
      onKeyDown={(event) => {
        if (event.key === 'Enter') finish(true)
      }}
    />
  )
}

/**
 * A title that is edited where it stands: a click (or Enter on it with the keyboard) turns it into
 * a text field of the same look. Enter or leaving the field saves, Esc puts the old text back, and
 * an empty title is not saved. Meant to sit inside a heading.
 */
export function EditableTitle(props: {
  value: string
  /** Names the field while editing and the button that starts it. */
  label: string
  maxLength: number
  onSave: (value: string) => void
  /** Opens already being edited with the whole text selected (a copy whose title is to be rewritten). */
  startEditing?: boolean
}) {
  const [editing, setEditing] = useState(props.startEditing === true)
  // Only the first edit of a copy selects everything; a later click puts the caret where it goes.
  const selectAll = useRef(props.startEditing === true)
  if (editing) {
    return (
      <TitleInput
        {...props}
        selectAll={selectAll.current}
        onDone={() => {
          selectAll.current = false
          setEditing(false)
        }}
      />
    )
  }
  return (
    <button
      type="button"
      title={props.label}
      className={`${LOOK} w-full cursor-text break-words text-left`}
      onClick={() => setEditing(true)}
    >
      {props.value}
    </button>
  )
}
