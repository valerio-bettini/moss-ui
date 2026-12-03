/**
 * The book of a Stream on the shelf of the Streams page: a cloth back in the Stream colour with two
 * raised cords and the Stream's initial pressed into it. It stands on the bottom rule of the row
 * (the row must be `relative` and take `--category` from `categoryStyle`); drawn only for a Stream that
 * has a colour. The initial is drawn by the stylesheet, so it is not text of the page.
 */
export function Book({ name }: { name: string }) {
  const initial = (Array.from(name.trim())[0] ?? '').toLocaleUpperCase()
  return (
    <span aria-hidden="true" data-testid="book" data-initial={initial} className="book">
      <i />
      <i />
    </span>
  )
}
