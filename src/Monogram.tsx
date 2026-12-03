import { cx } from './cx.ts'

/**
 * A person's initials on a coin: a milled (reeded) rim all round and a paper face (2026-11-30). The
 * rim is two steps of the iron of the rivets, in thin alternating wedges; the letters are drawn by
 * the stylesheet (`data-initials`), so they are not text of the page. `sm` is the 32px one of a
 * list, `lg` the 56px one of a page title. Neutral on purpose: it never carries a status colour.
 */
export function Monogram({
  initials,
  size = 'sm',
  className,
}: {
  initials: string
  size?: 'sm' | 'lg'
  className?: string
}) {
  return (
    <span
      aria-hidden="true"
      data-initials={initials}
      data-testid="monogram"
      className={cx('monogram', size === 'lg' && 'monogram-lg', className)}
    />
  )
}
