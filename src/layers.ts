import { useEffect, useRef } from 'react'

// Stack of open "layers" (inline editors, then the item panel). Escape closes the top one.
const stack: { id: symbol; close: () => void }[] = []

export function closeTopLayer(): boolean {
  const top = stack[stack.length - 1]
  if (!top) return false
  top.close()
  return true
}

/** Registers a layer while `active`; Esc runs `onEscape` for the most recently opened one. */
export function useEscapeLayer(onEscape: () => void, active = true) {
  const ref = useRef(onEscape)
  ref.current = onEscape
  useEffect(() => {
    if (!active) return
    const entry = { id: Symbol('layer'), close: () => ref.current() }
    stack.push(entry)
    return () => {
      const i = stack.indexOf(entry)
      if (i >= 0) stack.splice(i, 1)
    }
  }, [active])
}
