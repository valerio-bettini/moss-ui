import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { NoteSlip } from './NoteSlip.tsx'

describe('NoteSlip', () => {
  it('renders nothing when anchor is null', () => {
    const markup = renderToStaticMarkup(
      <NoteSlip anchor={null} title="Compact block" onClose={() => {}}>
        Close the seam before contact.
      </NoteSlip>,
    )
    expect(markup).toBe('')
  })
})
