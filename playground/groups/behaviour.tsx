import { useState } from 'react'
import {
  extendTypeAhead,
  focusAtEnd,
  isNavKey,
  moveIndex,
  typeAheadIndex,
} from '../../src/index.ts'
import type { Group } from '../registry.ts'

const labels = ['Apple', 'Apricot', 'Banana', 'Cherry', 'Date']

function Keys() {
  const [index, setIndex] = useState(0)
  const [typed, setTyped] = useState({ text: '', at: 0 })
  return (
    <div className="flex flex-col gap-2">
      <input
        className="field w-64"
        placeholder="Focus here: arrows, then type a letter"
        onKeyDown={(e) => {
          if (isNavKey(e.key)) {
            e.preventDefault()
            setIndex(moveIndex(index, e.key, labels.length))
            return
          }
          if (e.key.length !== 1) return
          const next = extendTypeAhead(typed, e.key, Date.now())
          setTyped(next)
          setIndex(typeAheadIndex(labels, next.text, index))
        }}
        onFocus={(e) => focusAtEnd(e.currentTarget)}
      />
      <ul className="text-note">
        {labels.map((label, i) => (
          <li key={label} className={i === index ? 'font-semibold text-accent' : 'text-ink2'}>
            {label}
          </li>
        ))}
      </ul>
    </div>
  )
}

export const behaviour: Group = {
  id: 'behaviour',
  title: 'Behaviour helpers',
  intro: 'Code with no markup: the small rules of keyboard lists.',
  entries: [
    {
      id: 'list-keys',
      title: 'List keys',
      covers: [
        'isNavKey',
        'NavKey',
        'moveIndex',
        'extendTypeAhead',
        'typeAheadIndex',
        'focusAtEnd',
      ],
      kind: 'behaviour',
      use: 'isNavKey tells arrows, Home and End; moveIndex moves the active row (wrapping); extendTypeAhead and typeAheadIndex find a row by the letters typed within 700 ms; focusAtEnd puts the caret after the text.',
      when: 'you write your own list that is used by keyboard.',
      example: Keys,
      code: 'if (isNavKey(e.key)) setIndex(moveIndex(index, e.key, count))',
    },
  ],
}
