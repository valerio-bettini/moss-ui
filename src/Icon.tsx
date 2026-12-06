import {
  Check,
  ChevronDown,
  ChevronRight,
  Copy,
  ExternalLink,
  Eye,
  EyeOff,
  Plus,
  User,
  X,
} from 'lucide-react'
import type { ComponentType, SVGProps } from 'react'
import { cx } from './cx.ts'

/** An icon of `lucide-react` (or any component that draws an svg and takes its props). */
export type IconComponent = ComponentType<SVGProps<SVGSVGElement>>

/**
 * The icons the components of this package draw themselves, by name (the check of a selected option,
 * the cross of a chip, the arrows of a picker and a link, the add, copy and show/hide buttons). Everything else is passed as a
 * `lucide-react` component: `<Icon name={Calendar} />`. This is the only file of the package that
 * imports the icon library.
 */
const ICONS = {
  done: Check,
  close: X,
  next: ChevronRight,
  expand: ChevronDown,
  externalLink: ExternalLink,
  user: User,
  add: Plus,
  copy: Copy,
  hide: EyeOff,
  show: Eye,
} as const satisfies Record<string, IconComponent>

export type IconName = keyof typeof ICONS

/** What an `icon` prop takes: the name of a built-in icon, or any `lucide-react` icon. */
export type IconSource = IconName | IconComponent

/** Every built-in name, for the test that each one resolves. */
export const ICON_NAMES = Object.keys(ICONS) as IconName[]

const TONES = {
  /** Secondary text colour: the default, for an icon beside a label. */
  muted: 'text-ink2',
  /** The active entry or the main action. */
  accent: 'text-accent',
  blocked: 'text-blocked',
  /** The colour of the text around it, for an icon inside a button of its own colour. */
  inherit: '',
} as const

/**
 * A line icon beside text: a built-in `IconName` or any `lucide-react` icon as `name` (decorative: hidden from assistive technology, the text says it). Size
 * and line weight are the theme tokens `--icon-size` and `--icon-stroke`; the colour is
 * `currentColor`, set through `tone`. `size="logo"` is the larger one of the logo, `size="hero"` the big soft one of an empty state.
 */
export function Icon(props: {
  name: IconSource
  tone?: keyof typeof TONES
  size?: 'normal' | 'logo' | 'hero'
  className?: string
}) {
  const Glyph = typeof props.name === 'string' ? ICONS[props.name] : props.name
  const classes = cx(
    'icon',
    props.size === 'logo' && 'icon-logo',
    props.size === 'hero' && 'icon-hero',
    TONES[props.tone ?? 'muted'],
    props.className,
  )
  return <Glyph className={classes} aria-hidden="true" focusable="false" />
}
