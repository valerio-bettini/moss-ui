import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { KeyHint } from './Chip.tsx'
import { Icon, type IconSource } from './Icon.tsx'
import { cx } from './cx.ts'

const VARIANTS = {
  primary: 'btn btn-primary',
  large: 'btn btn-primary btn-large',
  small: 'btn-small',
  link: 'cursor-pointer text-xs text-ink2 underline',
  /** The look of every icon-only button: a small square with a soft border (see `iconOnly`). */
  icon: 'btn-icon',
} as const

export type ButtonVariant = keyof typeof VARIANTS

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant
  hint?: ReactNode
} & ({ icon?: IconSource; iconOnly?: false } | { icon: IconSource; iconOnly: true })

/**
 * Button: `primary` (accent), `large` (the one main action of a page), `small` (outlined accent),
 * and `link` (quiet text). With `icon` the icon goes before the text; `iconOnly` (which needs an
 * `icon`) keeps the text for assistive technology and tests but shows only the icon, and always
 * takes the shared icon-button look (`icon` variant, whatever `variant` says). The text is its
 * tooltip when it is a string, unless a `title` is given. `hint` is the shortcut shown after the
 * label as a quiet `KeyHint` (nothing when empty).
 */
export function Button({
  variant = 'primary',
  type = 'button',
  className,
  icon,
  iconOnly,
  title,
  hint,
  children,
  ...rest
}: ButtonProps) {
  const tooltip = title ?? (iconOnly && typeof children === 'string' ? children : undefined)
  return (
    <button
      type={type}
      title={tooltip}
      className={cx(
        VARIANTS[iconOnly ? 'icon' : variant],
        icon && !iconOnly && 'inline-flex items-center gap-1.5',
        className,
      )}
      {...rest}
    >
      {icon && <Icon name={icon} tone="inherit" />}
      {iconOnly ? <span className="sr-only">{children}</span> : children}
      {hint && !iconOnly && (
        <KeyHint quiet className="ml-1.5">
          {hint}
        </KeyHint>
      )}
    </button>
  )
}
