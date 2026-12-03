/**
 * A slip of paper that leaves `from` (a field the text was written in) and slides into `target`
 * (where it now lives, such as a link to the list it was saved to), which then gives a small tap
 * (`pulse` is the element that taps, the target by default). Only the gesture: no state, and
 * nothing at all under reduced motion or when there is no field or target on the page.
 * Use it when something is put away in a place the user can see; not on every save.
 */
const FLIGHT_MS = 520
const SLIP_WIDTH = 150
const SLIP_HEIGHT = 34

export function flySlip(
  from: Element | null,
  target: Element | null,
  pulse: Element | null = target,
) {
  if (!from || !target || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const start = from.getBoundingClientRect()
  const end = target.getBoundingClientRect()
  const left = start.left + start.width / 2 - SLIP_WIDTH / 2
  const top = start.top + Math.min(start.height / 2, 60) - SLIP_HEIGHT / 2
  const dx = end.left + end.width / 2 - (left + SLIP_WIDTH / 2)
  const dy = end.top + end.height / 2 - (top + SLIP_HEIGHT / 2)

  const slip = document.createElement('div')
  slip.setAttribute('aria-hidden', 'true')
  slip.className = 'pointer-events-none fixed rounded-md border border-line bg-raised shadow-card'
  Object.assign(slip.style, {
    left: `${left}px`,
    top: `${top}px`,
    width: `${SLIP_WIDTH}px`,
    height: `${SLIP_HEIGHT}px`,
    zIndex: '1000',
  })
  document.body.append(slip)
  const flight = slip.animate(
    [
      { transform: 'translate(0, 0) rotate(0deg) scale(1)', opacity: 1 },
      {
        transform: `translate(${dx * 0.55}px, ${dy * 0.3 - 24}px) rotate(-5deg) scale(0.6)`,
        opacity: 1,
        offset: 0.5,
      },
      { transform: `translate(${dx}px, ${dy}px) rotate(-9deg) scale(0.1)`, opacity: 0.85 },
    ],
    { duration: FLIGHT_MS, easing: 'cubic-bezier(0.4, 0, 0.6, 1)' },
  )
  flight.onfinish = () => {
    slip.remove()
    ;(pulse ?? target).animate(
      [{ transform: 'scale(1)' }, { transform: 'scale(1.3)' }, { transform: 'scale(1)' }],
      { duration: 260, easing: 'cubic-bezier(0.34, 1.45, 0.64, 1)' },
    )
  }
}
