import {
  Archive,
  ArrowDown,
  ArrowLeftRight,
  ArrowLeft,
  ArrowUp,
  ArrowUpRight,
  AtSign,
  Bookmark,
  Box,
  Calendar,
  CalendarClock,
  Check,
  ClipboardCheck,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  Clock,
  Copy,
  ExternalLink,
  Eye,
  Repeat,
  EyeOff,
  Flag,
  Goal,
  Hash,
  House,
  Inbox,
  Layers,
  Kanban,
  Link,
  Lightbulb,
  Link2,
  MapPin,
  NotebookPen,
  Pencil,
  Play,
  Plus,
  RefreshCw,
  RotateCcw,
  Settings,
  ShipWheel,
  Target,
  Trash2,
  TrendingUp,
  User,
  Users,
  Waypoints,
  Wrench,
  X,
} from 'lucide-react'
import type { ComponentType, SVGProps } from 'react'
import { cx } from './cx.ts'

/**
 * The closed list of icons (AD-26): semantic name to `lucide-react` icon, one named import each so
 * the build keeps only these. This is the only file that may import `lucide-react`
 * (`npm run boundaries`). Add a name here, never an import in a feature.
 */
const ICONS = {
  // Logo and header
  helm: ShipWheel,
  home: House,
  streams: Waypoints,
  board: Kanban,
  inbox: Inbox,
  people: Users,
  capture: Pencil,
  // Board and rows
  owner: User,
  recheck: Clock,
  /** A real deadline (the due date), not the Monitor recheck. */
  due: CalendarClock,
  done: Check,
  /** Take a done goal back to open. */
  reopen: RotateCcw,
  /** Edit a text in place. */
  edit: Pencil,
  stream: Hash,
  /** The `@` that writes a person's handle into a text. */
  mention: AtSign,
  link: Link,
  linkStream: Link2,
  externalLink: ExternalLink,
  copy: Copy,
  /** Two sheets, as for copy: this one makes a new item from an existing one. */
  duplicate: Copy,
  blocked: Flag,
  // Buttons
  add: Plus,
  close: X,
  archive: Archive,
  remove: Trash2,
  keep: Bookmark,
  promote: ArrowUpRight,
  idea: Lightbulb,
  hide: EyeOff,
  show: Eye,
  refresh: RefreshCw,
  settings: Settings,
  // The sections of Settings (a person, the space, time, the calendar above, maintenance).
  space: Box,
  clock: Clock,
  maintenance: Wrench,
  /** The "?" that brings a hidden explanation back. */
  help: CircleHelp,
  // Meetings and calendar
  calendar: Calendar,
  /** A place: the venue of a match or a meeting, usually a link to a map. */
  place: MapPin,
  /** A meeting that comes back (a series). */
  repeat: Repeat,
  notebook: NotebookPen,
  /** Two meetings that share time (the overlap warnings of the timeline). */
  overlap: Layers,
  /** The arrow of a picker button. */
  expand: ChevronDown,
  previous: ChevronLeft,
  next: ChevronRight,
  // Planning
  goals: Goal,
  focus: Target,
  /** The Week review. */
  review: ClipboardCheck,
  /** Progress by stream. */
  progress: TrendingUp,
  back: ArrowLeft,
  /** Start now: add to the Focus and move to In progress. */
  play: Play,
  /** Swap two things: the active time zone and the second one. */
  swap: ArrowLeftRight,
  // Table sorting
  sortAsc: ArrowUp,
  sortDesc: ArrowDown,
} as const satisfies Record<string, ComponentType<SVGProps<SVGSVGElement>>>

export type IconName = keyof typeof ICONS

/** Every name, for the test that each one resolves. */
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
 * A line icon beside text (decorative: hidden from assistive technology, the text says it). Size
 * and line weight are the theme tokens `--icon-size` and `--icon-stroke`; the colour is
 * `currentColor`, set through `tone`. `size="logo"` is the larger one of the logo, `size="hero"` the big soft one of an empty state.
 */
export function Icon(props: {
  name: IconName
  tone?: keyof typeof TONES
  size?: 'normal' | 'logo' | 'hero'
  className?: string
}) {
  const Glyph = ICONS[props.name]
  const classes = cx(
    'icon',
    props.size === 'logo' && 'icon-logo',
    props.size === 'hero' && 'icon-hero',
    TONES[props.tone ?? 'muted'],
    props.className,
  )
  return <Glyph className={classes} aria-hidden="true" focusable="false" />
}
