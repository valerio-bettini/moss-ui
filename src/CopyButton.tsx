import { useEffect, useRef, useState } from 'react'
import { Button } from './Button.tsx'

const SHOWN_MS = 1500

/**
 * Copies a text to the clipboard, as an icon button. The icon turns into a tick for a moment when
 * copied; the tooltip says "Copied", or "Couldn't copy". `label` is what it copies ("Copy email").
 */
export function CopyButton({
  text,
  label,
  copiedLabel,
  failedLabel,
}: {
  text: string
  label: string
  copiedLabel: string
  failedLabel: string
}) {
  const [result, setResult] = useState<'copied' | 'failed' | null>(null)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  useEffect(() => () => clearTimeout(timer.current), [])

  const show = (next: 'copied' | 'failed') => {
    setResult(next)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setResult(null), SHOWN_MS)
  }
  const copy = async () => {
    try {
      // A missing clipboard API throws here too, and lands in the same message.
      await navigator.clipboard.writeText(text)
      show('copied')
    } catch {
      show('failed')
    }
  }

  const shown = { copied: copiedLabel, failed: failedLabel, none: label }[result ?? 'none']
  return (
    <Button icon={result === 'copied' ? 'done' : 'copy'} iconOnly onClick={() => void copy()}>
      {shown}
    </Button>
  )
}
