import type {
  InputHTMLAttributes,
  ReactNode,
  Ref,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from 'react'
import { cx } from './cx.ts'

type WithRef<T, E> = T & { ref?: Ref<E> }

/** Single-line text field. */
export function TextField({
  className,
  ...rest
}: WithRef<InputHTMLAttributes<HTMLInputElement>, HTMLInputElement>) {
  return <input className={cx('field', className)} {...rest} />
}

/** Date field (YYYY-MM-DD). */
export function DateField({ className, ...rest }: InputHTMLAttributes<HTMLInputElement>) {
  return <input type="date" className={cx('field', className)} {...rest} />
}

/**
 * Multi-line text field; `grow` makes it a single line that grows with its text, up to a few
 * lines; `unsized` leaves the height to the caller's `className`.
 */
export function TextArea({
  className,
  grow,
  unsized,
  ...rest
}: WithRef<TextareaHTMLAttributes<HTMLTextAreaElement>, HTMLTextAreaElement> & {
  grow?: boolean
  unsized?: boolean
}) {
  const size = unsized
    ? ''
    : grow
      ? 'max-h-32 min-h-0 resize-none field-sizing-content'
      : 'min-h-24'
  return <textarea rows={grow ? 1 : undefined} className={cx('field', size, className)} {...rest} />
}

export function Select({ className, ...rest }: SelectHTMLAttributes<HTMLSelectElement>) {
  return <select className={cx('field', className)} {...rest} />
}

/** A label above a control. `id` must be the id of the control. */
export function FormField(props: {
  id: string
  label: string
  /** The label stays for assistive tech and tests but is not drawn. */
  hideLabel?: boolean | undefined
  children: ReactNode
}) {
  return (
    <div>
      <label
        htmlFor={props.id}
        className={cx('mb-1 block text-xs font-semibold text-ink2', props.hideLabel && 'sr-only')}
      >
        {props.label}
      </label>
      {props.children}
    </div>
  )
}

/** A checkbox with its label. */
export function CheckboxField({
  label,
  ...rest
}: { label: string } & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="flex items-center gap-2 text-note font-semibold">
      <input type="checkbox" className="accent-accent" {...rest} />
      {label}
    </label>
  )
}

/** Fields that belong together, stacked. */
export function FieldGroup({ children }: { children: ReactNode }) {
  return <fieldset className="flex flex-col gap-2 border-0 p-0">{children}</fieldset>
}
