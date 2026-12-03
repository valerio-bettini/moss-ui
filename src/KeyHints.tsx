import { KeyHint } from './Chip.tsx'
import { Paragraph } from './Text.tsx'

/**
 * The keys of a list, said once in a quiet line under it ("j k move · Enter open"). The keys come
 * from the command registry; a null key (a command without a binding) leaves its words out.
 */
export function KeyHints(props: { hints: [key: string | null, what: string][] }) {
  return (
    <Paragraph className="mt-3 text-note">
      {props.hints
        .filter((hint): hint is [string, string] => Boolean(hint[0]))
        .map(([key, what]) => (
          <span key={what} className="mr-3 whitespace-nowrap">
            <KeyHint>{key}</KeyHint> {what}
          </span>
        ))}
    </Paragraph>
  )
}
