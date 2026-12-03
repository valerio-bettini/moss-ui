import type { ReactElement } from 'react'
import { cx } from './cx.ts'

/** The drawings of the empty states: a name for each, the same hand (a thin ink line, round ends), 120 x 96. */
export type VignetteName = 'inbox' | 'focus' | 'streams' | 'people' | 'review'

/** The strokes of each drawing; the paint (line, one pale fill, a ground shadow) is `.vignette` in the stylesheet. */
const DRAWINGS: Record<VignetteName, ReactElement> = {
  inbox: (
    <>
      <ellipse className="vignette-shadow" cx="60" cy="84" rx="44" ry="5" />
      <path className="vignette-tint" d="M26 50 L94 50 L104 66 L16 66 Z" />
      <path d="M16 66 L16 77 Q16 80 19 80 L101 80 Q104 80 104 77 L104 66" />
      <path d="M26 50 Q60 48.6 94 50" />
      <path d="M30 71 Q60 72.4 90 71" />
      <path d="M34 61 L84 52.5 M34 61 L32 64.6 L37.5 63.6 M84 52.5 L88 51.8 L89 54.6 L85 55.3" />
    </>
  ),
  focus: (
    <>
      <ellipse className="vignette-shadow" cx="58" cy="84" rx="46" ry="5" />
      <path d="M60 40 Q40 33 16 38 L16 74 Q40 69 60 77 Z" />
      <path className="vignette-tint" d="M60 40 Q80 33 104 38 L104 74 Q80 69 60 77 Z" />
      <path d="M60 40 L60 77" />
      <path d="M16 74 Q40 78 60 83 Q80 78 104 74" />
      <path d="M82 62 L98 28 L103 30.5 L87 64.5 Z M82 62 L85 69 L87 64.5 M98 28 L101 22 L106 24.5 L103 30.5" />
    </>
  ),
  streams: (
    <>
      <ellipse className="vignette-shadow" cx="60" cy="84" rx="34" ry="5" />
      <circle cx="60" cy="49" r="30" />
      <circle cx="60" cy="49" r="23.5" />
      <path d="M56 16 Q56 9 60 9 Q64 9 64 16" />
      <path d="M60 26 L60 30 M60 68 L60 72 M37 49 L41 49 M79 49 L83 49" />
      <path className="vignette-tint" d="M60 31 L66.5 49 L53.5 49 Z" />
      <path d="M60 31 L66.5 49 L60 67 L53.5 49 Z" />
    </>
  ),
  people: (
    <>
      <ellipse className="vignette-shadow" cx="60" cy="84" rx="50" ry="5" />
      <g id="vignette-chair">
        <path d="M20 28 Q20 25 23 25 L39 25 Q42 25 42 28 L42 47 L20 47 Z" />
        <path
          className="vignette-tint"
          d="M15 51 L47 51 Q48 51 48 53 L48 57 L14 57 L14 53 Q14 51 15 51 Z"
        />
        <path d="M20 57 L18 81 M42 57 L44 81 M31 57 L31 62" />
      </g>
      <use href="#vignette-chair" x="58" />
    </>
  ),
  review: (
    <>
      <ellipse className="vignette-shadow" cx="56" cy="84" rx="46" ry="5" />
      <path className="vignette-tint" d="M22 18 L78 18 L78 25 L22 25 Z" />
      <path d="M22 18 L78 18 L78 76 L22 76 Z" />
      <path d="M22 25 L78 25 M34 14 L34 21 M66 14 L66 21" />
      <path d="M22 41 L78 41 M22 58 L78 58 M41 25 L41 76 M60 25 L60 76" opacity={0.55} />
      <path d="M86 24 L100 24 L100 82 L86 82 Z M86 34 L92 34 M86 44 L90 44 M86 54 L92 54 M86 64 L90 64 M86 74 L92 74" />
    </>
  ),
}

/**
 * A small ink drawing for an empty state (2026-12-01): an object of the desk that fits what is
 * missing (an empty tray for the Inbox, an open notebook for the Focus, a compass for the Streams).
 * One stroke colour, one pale fill and a soft shadow on the ground; no faces and no words in it. It
 * is decoration: the sentence beside it says what is empty.
 */
export function Vignette({
  name,
  size = 'md',
  className,
}: {
  name: VignetteName
  size?: 'sm' | 'md'
  className?: string
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 96"
      data-testid="vignette"
      data-vignette={name}
      className={cx('vignette', size === 'sm' && 'vignette-sm', className)}
    >
      {DRAWINGS[name]}
    </svg>
  )
}
