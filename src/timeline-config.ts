import type { IconSource } from './Icon.tsx'

/** What one kind of dot looks like. Every field is optional: a variant only says what it changes. */
export interface DotConfig {
  /** `filled` (a solid dot) or `hollow` (an empty ring; it can read as a checkbox). */
  variant?: 'filled' | 'hollow'
  /** `ink` (the default), `quiet` (light: something over) or `accent`. */
  tone?: 'ink' | 'quiet' | 'accent'
  /** `md` is 12px (the default), `sm` 8px, `lg` 20px; an icon makes it `lg` unless a size is set. */
  size?: 'sm' | 'md' | 'lg'
  /** An icon inside the dot. */
  icon?: IconSource
  /** A soft ring that breathes, for the one that is now or next. */
  pulse?: boolean
  /** Relief: a domed, lit rivet instead of a flat disc (not on the small size). */
  relief?: boolean
}

/** How the axis looks. */
export interface AxisConfig {
  /**
   * `plain`: one line from the first dot to the last (the default). `progress`: the part behind us
   * is the full line and the part ahead is lighter, as far as the first row that is not `over`.
   */
  mode?: 'plain' | 'progress'
  /** In `progress` mode, how the part ahead looks: `light` (a paler line) or `dashed`. */
  ahead?: 'light' | 'dashed'
}

/**
 * The configuration a timeline is created with. `dots` names the kinds of dot the rows can ask for
 * (`<TimelineItem dot="over">`); `default` is the base every kind starts from, and a row that names
 * none gets it. A name that is not defined gets the default too.
 */
export interface TimelineConfig {
  /** Width of a column before the dots (a time, a date), any CSS length; none if not given. */
  lead?: string
  axis?: AxisConfig
  /** The room kept round a dot, any CSS length: the axis stops short of it. None (touching) by default. */
  dotGap?: string
  dots?: Record<string, DotConfig>
}

/** The dot a row asks for: the name of a kind, or a description of its own. Over the default. */
export function resolveDot(config: TimelineConfig, dot?: string | DotConfig): DotConfig {
  const base = config.dots?.default ?? {}
  const own = typeof dot === 'string' ? config.dots?.[dot] : dot
  return { ...base, ...own }
}

/** A row as the axis sees it: where its dot is (from the top of the timeline) and whether it is behind us. */
export interface SplitRow {
  center: number
  over: boolean
}

/**
 * Where the line stops being "behind us": the middle of the dot of the first row that is not over,
 * or the end of the timeline when every row is over.
 */
export function axisSplit(rows: SplitRow[], length: number): number {
  const next = rows.find((row) => !row.over)
  return next ? next.center : length
}
