import type { HTMLAttributes, ReactNode } from 'react'
import { Icon, type IconSource } from './Icon.tsx'
import { cx } from './cx.ts'

const SIZES = {
  page: 'text-page-title',
  /** The greeting of Today. */
  greeting: 'text-greeting',
  /** The block a page leads with (Active on a Stream page). */
  lead: 'text-2xl',
  /** A section of a page that has no card of its own (Notes & decisions). */
  block: 'text-block',
  section: 'text-base',
  column: 'text-column-title',
} as const

/** Serif heading at one of the design system sizes. */
export function Heading({
  level,
  size,
  className,
  ...rest
}: HTMLAttributes<HTMLHeadingElement> & { level: 1 | 2 | 3; size: keyof typeof SIZES }) {
  const Tag = `h${level}` as 'h1'
  return (
    <Tag
      className={cx(
        'font-serif',
        size === 'greeting' ? 'font-strong' : 'font-semibold',
        SIZES[size],
        className,
      )}
      {...rest}
    />
  )
}

/** Body paragraph in the secondary text colour. */
export function Paragraph({ className, ...rest }: HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cx('text-ink2', className)} {...rest} />
}

const TONES = {
  blocked: 'font-semibold text-blocked',
  recheck: 'font-semibold text-recheck',
  done: 'font-semibold text-done',
  muted: 'text-ink2',
  past: 'text-past',
} as const

/**
 * Short status text: always a word, never colour alone (design system, signals). An `icon` goes before
 * the words, in the same colour.
 */
export function Signal({
  tone,
  icon,
  className,
  children,
  ...rest
}: HTMLAttributes<HTMLSpanElement> & {
  tone: keyof typeof TONES
  icon?: IconSource
  children: ReactNode
}) {
  const layout = icon ? 'flex items-center gap-1' : 'block'
  return (
    <span className={cx(layout, 'text-xs', TONES[tone], className)} {...rest}>
      {icon && <Icon name={icon} tone="inherit" />}
      {icon ? <span>{children}</span> : children}
    </span>
  )
}

/**
 * A `@person` or `#stream` written in text: underlined in the accent when it points at something
 * real, with a dashed underline when it stays plain text (AD-24).
 */
export function InlineRef({ known, children }: { known: boolean; children: ReactNode }) {
  const tone = known ? 'border-accent' : 'border-dashed border-ink2'
  return <span className={cx('border-b font-strong text-ink', tone)}>{children}</span>
}
