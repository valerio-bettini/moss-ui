import { ProgressRing } from './ProgressRing.tsx'

/**
 * The progress of a card header: a ring with "1/5" inside it (the title says "1 of 5 done"). The
 * ring is always drawn, empty at 0; nothing for an empty total.
 */
export function DoneProgress(props: { done: number; total: number }) {
  return <ProgressRing done={props.done} total={props.total} />
}
