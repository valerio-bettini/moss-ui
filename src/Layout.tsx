import { type KeyboardEvent, type ReactNode, useRef, useState } from 'react'
import { CountBadge } from './CountBadge.tsx'
import { KeyHint } from './Chip.tsx'
import { Icon, type IconSource } from './Icon.tsx'
import { cx } from './cx.ts'
import { useLogoSteps } from './logo-turn.ts'
import { Odometer } from './Odometer.tsx'
import { isPlainClick } from './links.ts'
import { Popover } from './Popover.tsx'

/** Page frame: header, main, footer stacked to the full height. */
export function AppShell({ children }: { children: ReactNode }) {
  return <div className="flex min-h-full flex-col">{children}</div>
}

/**
 * The width of a page: `page` is Today, `reading` the lists and readable pages, `board` the Board
 * (it has columns), `fill` the whole window. Each is a centred column of a theme width
 * (`container-page`, `-reading`, `-board`); below it the column fills the window as before. The
 * header is not in the column: it always takes the whole width.
 */
export type PageWidth = 'fill' | 'page' | 'reading' | 'board'

const COLUMNS: Record<PageWidth, string | undefined> = {
  fill: undefined,
  page: 'mx-auto w-full max-w-page',
  reading: 'mx-auto w-full max-w-reading',
  board: 'mx-auto w-full max-w-board',
}

/** Main area; its content is the centred column of the page's width. */
export function PageMain({ children, width = 'fill' }: { children: ReactNode; width?: PageWidth }) {
  // Today (`page`) starts closer to the header: its greeting is the compact block.
  return (
    <main className={cx('flex-1 px-page-x pb-2', width === 'page' ? 'pt-4' : 'pt-6')}>
      {COLUMNS[width] ? <div className={COLUMNS[width]}>{children}</div> : children}
    </main>
  )
}

/** Main area that centres its content (first-run screen). */
export function CenteredMain({ children }: { children: ReactNode }) {
  return <main className="flex min-h-full items-center justify-center p-8">{children}</main>
}

/** The mark of the logo, which turns an eighth of a turn each time `turnLogo` is called. */
function LogoWheel({ children }: { children: ReactNode }) {
  const steps = useLogoSteps()
  return (
    <span
      aria-hidden="true"
      data-testid="logo-wheel"
      data-steps={steps}
      className="logo-wheel inline-flex"
      style={{ rotate: `${steps * 45}deg` }}
    >
      {children}
    </span>
  )
}

/**
 * The header takes the whole width of the window, whatever the column of the page (room to space
 * its parts), and stays at the top while the page scrolls: a fixed height (`header`), so a panel
 * that sticks under it starts at `sticky-top`.
 */
export function Header(props: { name: string; mark: ReactNode; children: ReactNode }) {
  return (
    <header className="sticky top-0 z-5 h-header border-b border-line-soft bg-surface px-page-x shadow-key">
      <div className="flex h-full items-center gap-3 lg:gap-7">
        <span className="flex items-center gap-2 font-serif text-xl font-bold tracking-tight">
          <LogoWheel>{props.mark}</LogoWheel>
          {props.name}
        </span>
        {props.children}
      </div>
    </header>
  )
}

/** The main navigation: items grow to fill the header between the logo and the Capture field. */
export function NavBar({ children, label }: { children: ReactNode; label: string }) {
  return (
    <nav aria-label={label} className="flex flex-1 gap-1">
      {children}
    </nav>
  )
}

/** The quiet dot between the pages visited most and those visited less, in the main navigation. */
export function NavDivider() {
  return (
    <span aria-hidden="true" className="self-center px-1 text-ink2" data-testid="nav-divider">
      ·
    </span>
  )
}

/**
 * A navigation item with its icon (accent when active) and its shortcut hint (read from the
 * command registry by the shell). The active one is a raised soft pill.
 * A plain click navigates in the app; a modified click keeps the browser's behaviour.
 */
export function NavItem(props: {
  href: string
  icon: IconSource
  active: boolean
  hint?: string | null
  /** A count after the label; left out at 0. */
  count?: number
  onNavigate: () => void
  children: ReactNode
}) {
  return (
    <a
      href={props.href}
      aria-current={props.active ? 'page' : undefined}
      className={cx(
        'flex items-center gap-2 whitespace-nowrap rounded-pill px-2.5 py-1.5 text-nav font-semibold transition-colors lg:px-3.5',
        props.active
          ? 'border border-line-soft bg-raised text-ink shadow-card'
          : 'border border-transparent text-ink2 hover:bg-sunken/60 hover:text-ink',
      )}
      onClick={(event) => {
        if (!isPlainClick(event)) return
        event.preventDefault()
        props.onNavigate()
      }}
    >
      <Icon name={props.icon} tone={props.active ? 'accent' : 'muted'} />
      {props.children}
      {!!props.count && (
        <CountBadge data-testid="nav-count">
          <Odometer value={props.count} />
        </CountBadge>
      )}
      {props.hint && (
        <small className="text-nav-hint font-normal text-past max-lg:hidden">{props.hint}</small>
      )}
    </a>
  )
}

/** One page of a `NavMenu`. */
export type NavMenuItem = {
  href: string
  icon: IconSource
  label: string
  active: boolean
  onNavigate: () => void
}

/**
 * A group of pages behind one navigation item: a pill that opens a small list under it. It looks
 * like a `NavItem` and, while one of its pages is open, it lights up with that page's icon and
 * name, so the header always says where you are; otherwise it shows its own `label` and `icon`.
 * The list closes with Esc, a click outside or a choice; the arrows move between the pages.
 */
export function NavMenu(props: {
  label: string
  icon: IconSource
  items: readonly NavMenuItem[]
  testId?: string
}) {
  const [open, setOpen] = useState(false)
  const anchor = useRef<HTMLButtonElement>(null)
  const current = props.items.find((item) => item.active)

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = event.key === 'ArrowDown' ? 1 : event.key === 'ArrowUp' ? -1 : 0
    if (!step) return
    event.preventDefault()
    const rows = [...event.currentTarget.querySelectorAll<HTMLElement>('[role="menuitem"]')]
    const at = rows.indexOf(document.activeElement as HTMLElement)
    rows[(at + step + rows.length) % rows.length]?.focus()
  }

  return (
    <>
      <button
        ref={anchor}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        data-testid={props.testId}
        className={cx(
          'flex items-center gap-2 whitespace-nowrap rounded-pill px-2.5 py-1.5 text-nav font-semibold transition-colors lg:px-3.5',
          current
            ? 'border border-line-soft bg-raised text-ink shadow-card'
            : 'border border-transparent text-ink2 hover:bg-sunken/60 hover:text-ink',
        )}
        onClick={() => setOpen((value) => !value)}
      >
        <Icon name={current?.icon ?? props.icon} tone={current ? 'accent' : 'muted'} />
        {current?.label ?? props.label}
        <Icon name="expand" tone="muted" />
      </button>
      {open && (
        <Popover
          anchor={anchor}
          role="menu"
          aria-label={props.label}
          focus='[role="menuitem"]'
          onClose={() => setOpen(false)}
          onKeyDown={onKeyDown}
        >
          {props.items.map((item) => (
            <a
              key={item.href}
              href={item.href}
              role="menuitem"
              aria-current={item.active ? 'page' : undefined}
              className={cx(
                'flex items-center gap-2 rounded-sm px-2.5 py-1.5 text-note text-ink outline-none hover:bg-sunken focus-visible:bg-sunken',
                item.active && 'bg-sunken font-semibold',
              )}
              onClick={(event) => {
                if (!isPlainClick(event)) return
                event.preventDefault()
                setOpen(false)
                item.onNavigate()
              }}
            >
              <Icon name={item.icon} tone={item.active ? 'accent' : 'muted'} />
              {item.label}
            </a>
          ))}
        </Popover>
      )}
    </>
  )
}

/**
 * A small soft pill in the footer: `line-soft` border, accent icon, semibold small text; `raised`
 * on hover, pushed down while pressed, an accent tint when its page is the open one. A real anchor:
 * a plain click stays in the app, a modified click keeps the browser's behaviour. The key hint is
 * quiet and goes away on a narrow window.
 */
export function FooterLink(props: {
  href: string
  icon: IconSource
  active?: boolean
  hint?: string | null
  title?: string
  onNavigate: () => void
  children: ReactNode
}) {
  return (
    <a
      href={props.href}
      title={props.title}
      aria-current={props.active ? 'page' : undefined}
      className={cx(
        'inline-flex h-7 items-center gap-1.5 whitespace-nowrap rounded-pill border px-2.5 text-xs font-semibold transition-colors active:translate-y-px',
        props.active
          ? 'border-accent/40 bg-accent/10 text-ink'
          : 'border-line-soft text-ink2 hover:bg-raised hover:text-ink active:bg-sunken',
      )}
      onClick={(event) => {
        if (!isPlainClick(event)) return
        event.preventDefault()
        props.onNavigate()
      }}
    >
      <Icon name={props.icon} tone="accent" />
      {props.children}
      {props.hint && (
        <KeyHint quiet className="max-sm:hidden">
          {props.hint}
        </KeyHint>
      )}
    </a>
  )
}

/**
 * The bottom bar, always in view: it sticks to the bottom of the window (and sits at the bottom
 * of a short page, under the stretching main), on the paper surface with a soft shadow so the
 * content scrolls under it cleanly. Its height is the `footer` measure, which the sticky
 * panels and the action bar leave free. Under the overlays, the popovers and the toast.
 */
export function Footer({ children }: { children: ReactNode }) {
  return (
    <footer className="sticky bottom-0 z-5 flex h-footer shrink-0 items-center justify-between gap-4 border-t border-line-soft bg-surface px-page-x text-xs text-ink2 shadow-footer">
      {children}
    </footer>
  )
}
