import {
  type ComponentProps,
  type CSSProperties,
  type ReactNode,
  createContext,
  use,
  useRef,
} from 'react'
import { Icon } from './Icon.tsx'
import { type DotConfig, type TimelineConfig, resolveDot } from './timeline-config.ts'
import { useAxisSplit } from './use-axis-split.ts'
import { cx } from './cx.ts'

const NO_CONFIG: TimelineConfig = {}
const ConfigContext = createContext<TimelineConfig>(NO_CONFIG)

/** The CSS custom properties the configuration sets on the list. */
function configStyle(config: TimelineConfig, style?: CSSProperties): CSSProperties {
  const vars: Record<string, string> = {}
  if (config.lead !== undefined) vars['--timeline-lead'] = config.lead
  if (config.dotGap !== undefined) vars['--timeline-dot-gap'] = config.dotGap
  return { ...vars, ...style } as CSSProperties
}

/**
 * A vertical timeline: one axis over the rows, a dot for each, ending in a flat bar (the perch).
 * Rows (`TimelineItem`) can be any height and hold anything; the axis, the dots and the columns
 * share their measures (tokens on `.timeline`, see `components.css`), so nothing is placed by hand.
 * Whoever uses it says how it looks once, in `config` (`TimelineConfig`): a `lead` column before
 * the dots, the look of the `axis`, the kinds of `dots` the rows can pick by name. The list takes
 * the `<li>` items and any other `<li>` (a line between two rows) as children.
 */
export function Timeline({
  config = NO_CONFIG,
  className,
  style,
  children,
}: {
  config?: TimelineConfig
  className?: string
  style?: CSSProperties
  children?: ReactNode
}) {
  const list = useRef<HTMLUListElement>(null)
  const progress = config.axis?.mode === 'progress'
  useAxisSplit(list, progress)
  return (
    <ConfigContext value={config}>
      <ul
        ref={list}
        className={cx(
          'timeline',
          config.lead !== undefined && 'timeline-led',
          progress && 'timeline-progress',
          progress && config.axis?.ahead === 'dashed' && 'timeline-ahead-dashed',
          className,
        )}
        style={configStyle(config, style)}
      >
        {children}
      </ul>
    </ConfigContext>
  )
}

/**
 * One row of a `Timeline` (an `<li>`; it takes the props of one). `dot` picks the dot: the name of a
 * kind the timeline's config defines, or a `DotConfig` of its own; `marker` puts anything else on
 * the axis instead. The children are the body, `lead` sits before the dots when the timeline has a
 * `lead` column, and `trail` (if given) after the body. `over` says it is behind us (the axis in
 * `progress` mode runs full up to the first row that is not). Its look (border colour, background,
 * shadow) is the app's: the item only fixes the padding and a transparent 1px border, which the
 * axis' position counts. Set `--timeline-ring` on it to the colour it paints behind the dot.
 */
export function TimelineItem({
  dot,
  marker,
  over,
  lead,
  trail,
  className,
  children,
  ...rest
}: {
  dot?: string | DotConfig
  marker?: ReactNode
  over?: boolean
  lead?: ReactNode
  trail?: ReactNode
  children?: ReactNode
} & Omit<ComponentProps<'li'>, 'children'>) {
  const config = use(ConfigContext)
  return (
    <li className={cx('timeline-item', className)} data-over={over ? 'true' : undefined} {...rest}>
      <div className="timeline-lead">{lead}</div>
      <div className="timeline-marker">
        {marker ?? <TimelineDot {...resolveDot(config, dot)} />}
      </div>
      <div className="timeline-body">{children}</div>
      {trail !== undefined && <div className="timeline-trail">{trail}</div>}
    </li>
  )
}

/**
 * The dot of a timeline row (`DotConfig`): solid or hollow, with or without an icon, in three tones
 * and three sizes, flat or in relief, and it can pulse. Rows get theirs from the timeline's config;
 * use it directly for a `marker` of your own. Decorative: the row says what it is.
 */
export function TimelineDot({
  variant = 'filled',
  tone = 'ink',
  size,
  icon,
  pulse,
  relief,
}: DotConfig) {
  const sized = size ?? (icon ? 'lg' : 'md')
  return (
    <span
      aria-hidden="true"
      className={cx(
        'timeline-dot',
        sized === 'sm' && 'timeline-dot-sm',
        sized === 'lg' && 'timeline-dot-lg',
        variant === 'hollow' && 'timeline-dot-hollow',
        tone === 'quiet' && 'timeline-dot-quiet',
        tone === 'accent' && 'timeline-dot-accent',
        relief && 'timeline-dot-relief',
        pulse && 'timeline-dot-pulse',
      )}
    >
      {icon && <Icon name={icon} tone="inherit" />}
    </span>
  )
}
