import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { ResizeHandle, resizedValue } from './ResizeHandle.tsx'

const range = { min: 5, max: 60, step: 5 }

describe('resizedValue', () => {
  it('moves the start by the drag and lands on the step', () => {
    expect(resizedValue(15, 6.4, range)).toBe(20)
    expect(resizedValue(15, 1, range)).toBe(15)
    expect(resizedValue(30, -9, range)).toBe(20)
  })

  it('never leaves the range', () => {
    expect(resizedValue(55, 40, range)).toBe(60)
    expect(resizedValue(10, -40, range)).toBe(5)
  })
})

describe('ResizeHandle', () => {
  it('is a vertical slider named by its label, with the size and its limits', () => {
    const out = renderToStaticMarkup(
      <ResizeHandle
        label="Drag to change the duration"
        value={20}
        min={5}
        max={60}
        step={5}
        pxPerUnit={5}
        onChange={() => {}}
      />,
    )
    expect(out).toContain('role="slider"')
    expect(out).toContain('aria-orientation="vertical"')
    expect(out).toContain('aria-valuenow="20"')
    expect(out).toContain('aria-valuemin="5"')
    expect(out).toContain('aria-valuemax="60"')
    expect(out).toContain('aria-label="Drag to change the duration"')
  })
})
