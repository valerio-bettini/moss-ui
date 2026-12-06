import type { ReactNode } from 'react'
import { Card } from './Card.tsx'
import { Icon, type IconSource } from './Icon.tsx'
import { Heading } from './Text.tsx'
import { cx } from './cx.ts'

/**
 * The head of a section on Today: a soft tile with the section's icon, the serif title, the meta
 * at the right and a rule that fades out under them (`fade-rule`).
 */
function SectionHead(props: { title: string; icon: IconSource; meta?: ReactNode; sub?: ReactNode }) {
  return (
    <div className="mb-4">
      <div className="flex items-center gap-3">
        <span className="grid size-7.5 shrink-0 place-items-center rounded-lg bg-accent-soft ring-1 ring-accent/20">
          <Icon name={props.icon} tone="accent" />
        </span>
        <Heading level={2} size="block" className="whitespace-nowrap">
          {props.title}
        </Heading>
        {props.meta && (
          <span className="ml-auto shrink-0 font-sans text-xs font-normal text-ink2">
            {props.meta}
          </span>
        )}
      </div>
      {props.sub && <div className="mt-1.5 pl-10.5">{props.sub}</div>}
      <div aria-hidden="true" className="fade-rule mt-3" />
    </div>
  )
}

/**
 * A card with a serif title on the left and a small meta text (or key hints) on the right. `hero`
 * gives it the warm wash of the Home's lead block (the Weekly goals). `flat` is the same title and
 * content with no card around it (a section of a page that already has its one box). With an
 * `icon` the head is the Today one (`SectionHead`) and the card sits a step higher off the page; `sub`
 * is a quiet line under the title there (the overlaps of the day), in line with the title and not
 * squeezed beside it. The title never wraps.
 */
export function SectionCard(props: {
  title: string
  meta?: ReactNode
  hero?: boolean
  flat?: boolean
  icon?: IconSource
  sub?: ReactNode
  children: ReactNode
}) {
  const head = props.icon ? (
    <SectionHead title={props.title} icon={props.icon} meta={props.meta} sub={props.sub} />
  ) : (
    <Heading
      level={2}
      size={props.flat ? 'block' : 'section'}
      className={cx('flex items-baseline justify-between gap-3', props.flat ? 'mb-1' : 'mb-3')}
    >
      {props.title}
      {props.meta && <span className="font-sans text-xs font-normal text-ink2">{props.meta}</span>}
    </Heading>
  )
  const content = (
    <>
      {head}
      {props.children}
    </>
  )
  if (props.flat) return <section>{content}</section>
  return (
    <Card
      lift={props.icon ? 'layered' : 'none'}
      className={cx('mb-5', props.hero && 'hero-surface')}
    >
      {content}
    </Card>
  )
}
