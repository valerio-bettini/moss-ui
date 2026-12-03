/**
 * The closed list of category colours: names only. `category-colors.css` gives each name its solid
 * colour (and the tint made from it), once, for every theme. An app colours whatever it likes with
 * them (streams, areas, teams, categories) by passing a name to `Card`, `Chip`, `ColorDot`, `Book`.
 */
export const CATEGORY_COLORS = [
  'ochre',
  'olive',
  'moss',
  'teal',
  'sky',
  'indigo',
  'plum',
  'rose',
  'clay',
  'slate',
] as const

export type CategoryColor = (typeof CATEGORY_COLORS)[number]

export const isCategoryColor = (value: unknown): value is CategoryColor =>
  CATEGORY_COLORS.includes(value as CategoryColor)
