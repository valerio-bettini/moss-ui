import { useEffect, useRef, useState } from 'react'
import { FormField, TextArea, TextField } from './Field.tsx'

/**
 * A text control that saves when it loses focus: no Save button, nothing to discard. The saved
 * text is trimmed; an empty value is put back when `required`. It re-reads the server's copy,
 * but never while the control has focus, so a refetch cannot overwrite what is being typed.
 */
export function BlurField(props: {
  id: string
  label: string
  value: string
  multiline?: boolean
  required?: boolean
  /** Keep the label for assistive tech and tests only, when a card title already says it. */
  hideLabel?: boolean
  /** Save the text exactly as typed, for notes whose spacing and line breaks matter. */
  verbatim?: boolean
  /** A text that reads as a title: no box until it is hovered or has focus (the goals cards). */
  quiet?: boolean
  /** A line of body text (a step of an item): no box until hovered or focused. */
  plain?: boolean
  maxLength: number
  autoFocus?: boolean
  /** Called when the control loses focus, whether or not anything was saved. */
  onLeave?: () => void
  onSave: (value: string) => void
}) {
  const [text, setText] = useState(props.value)
  const focused = useRef(false)
  useEffect(() => {
    if (!focused.current) setText(props.value)
  }, [props.value])

  const commit = () => {
    focused.current = false
    props.onLeave?.()
    const next = props.verbatim ? text : text.trim()
    if (props.required && !next) setText(props.value)
    else if (next !== props.value) props.onSave(next)
    else setText(props.value)
  }
  const Control = props.multiline ? TextArea : TextField
  return (
    <FormField id={props.id} label={props.label} hideLabel={props.hideLabel}>
      <Control
        id={props.id}
        value={text}
        className={props.quiet ? 'field-quiet' : props.plain ? 'field-plain' : undefined}
        maxLength={props.maxLength}
        autoFocus={props.autoFocus}
        onChange={(event) => setText(event.target.value)}
        onFocus={() => {
          focused.current = true
        }}
        onBlur={commit}
      />
    </FormField>
  )
}
