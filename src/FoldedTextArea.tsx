import { type TextareaHTMLAttributes, useLayoutEffect, useRef, useState } from 'react'
import { Button } from './Button.tsx'
import { TextArea } from './Field.tsx'

/**
 * A multi-line field that shows only about three lines of a long text, with a "more" link that
 * opens all of it ("less" folds it again). It is the same editable field: focusing it opens it, and
 * a short or empty text has no link. Props are those of a `textarea`.
 */
export function FoldedTextArea({
  onFocus,
  moreLabel,
  lessLabel,
  ...rest
}: TextareaHTMLAttributes<HTMLTextAreaElement> & { moreLabel: string; lessLabel: string }) {
  const [open, setOpen] = useState(false)
  const [long, setLong] = useState(false)
  const field = useRef<HTMLTextAreaElement>(null)
  useLayoutEffect(() => {
    const el = field.current
    if (el && !open) setLong(el.scrollHeight > el.clientHeight + 1)
  }, [rest.value, open])

  return (
    <>
      <TextArea
        {...rest}
        unsized
        ref={field}
        className={
          open
            ? 'min-h-24 resize-none field-sizing-content'
            : 'min-h-12 max-h-17 resize-none overflow-hidden field-sizing-content'
        }
        onFocus={(event) => {
          setOpen(true)
          onFocus?.(event)
        }}
      />
      {(long || open) && (
        <Button
          variant="link"
          className="mt-1"
          aria-expanded={open}
          onClick={() => setOpen((was) => !was)}
        >
          {open ? lessLabel : moreLabel}
        </Button>
      )}
    </>
  )
}
