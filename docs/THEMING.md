# Theming

How the look is built, what each colour means, and how to add a second theme. The components never
write a colour: they use **roles**, and a theme file gives every role a value.

## Three layers

| Layer | File | What it holds |
|---|---|---|
| 1. Palette | `src/theme/palette.css` | Raw colours named by hue and step (`--palette-forest-700`, `--palette-paper-200`), no meaning. Steps run from light (50) to dark (900). |
| 2. Roles | `src/theme/roles.css` | The names components use (`bg-accent`, `text-ink`, `shadow-card`). Each role is registered with a loud placeholder (magenta, no shadow): the value comes from a theme file. |
| 3. Theme | `src/theme/theme-moss-clay.css`, `src/theme/theme-moss-clay-dark.css` | `[data-theme="…"] { … }`: binds each role to the palette (`moss-clay` light and `moss-clay-dark` Warm Peat). |

Category colours (`src/theme/category-colors.css`) are written in hex and are shared by every theme.
`src/css/tokens.css` holds the non-colour tokens (type scale, radii, measures of the shell, motion).

## What each colour means

One colour, one meaning.

| Role | Meaning | Examples |
|---|---|---|
| `accent` (moss green) | The action and where you are | primary button, active navigation, Add |
| `warm` (clay) | Warm emphasis, the second voice | "in progress", a thing that is yours |
| `tertiary` (violet) | What is neither action nor warning: a third kind of thing | a time arc, a calm marker |
| `blocked`, `recheck`, `done` | The signals: danger, warning, success | blocked, look again, finished |
| `ink`, `ink2`, `past` | Text: main, secondary, a thing that is over | |
| `background`, `surface`, `raised`, `sunken` | Surfaces, from the page to a well | page, card, container, inset |
| `line`, `line-soft`, `optional-edge` | Hairlines | |
| `pill-<state>`, `pill-<state>-ink` | A soft fill and its ink for five states (todo, progress, monitor, done, blocked) | |
| `host-wash/edge`, `optional-wash`, `selection-ring`, `focus-ring`, `shade` | Marks, rings, and always-dark shadow/backdrop tint | |
| `shadow-*` | Depth in steps: card, raised, lift, float, sunken, key, footer, now, tile, done | |
| `category`, `category-tint`, `category-edge` | A component sets `--category` to one of the ten category colours; the tint and the edge follow | `<Card categoryColor="teal">` |

A colour is never the only signal: a word or an icon always comes with it.

## Category colours

`CATEGORY_COLORS`: ochre, olive, moss, teal, sky, indigo, plum, rose, clay, slate. They tell things
apart (areas, teams, projects). Store the name, never the value; `isCategoryColor` checks data you
do not trust. The accent is kept clearly apart from each of them (the guard measures it).

## Add a theme

1. Copy `src/theme/theme-moss-clay.css` to `src/theme/theme-<name>.css`.
2. Change the selector to `[data-theme="<name>"]`.
3. Give **every** role a value, from the palette (add palette steps in `palette.css` if you need new hues). Write no colour value in the theme file; values are `var(--palette-…)` or a `color-mix` of roles.
4. Import it once from `src/ui.css`: `@import "./theme/theme-<name>.css";`.
5. Run `npm run check`. The guard (`src/theme/theme-guard.test.ts`) reads every `theme-*.css` by itself and fails if a role is missing or extra, if a colour is written outright, if text and pills fall under 4.5:1 contrast, or if the accent gets too close to a category colour.
6. Use it: `applyTheme('<name>')` to pick explicitly, `systemTheme()` / `followSystemTheme()` to follow `prefers-color-scheme`, and write `data-theme="<name>"` on `<html>` in `index.html` so the first paint is right.

A new **role** is added in `roles.css` and needs a value in every theme file (the guard fails
otherwise).

## Type

`--font-serif` (Iowan Old Style, Palatino, then the bundled Fraunces) for titles and names;
`--font-sans` (Avenir Next, then the bundled Instrument Sans) for everything else. The system fonts
come first; the bundled variable fonts (`moss-ui/fonts.css`, Latin with italic) only serve where the
system has neither. Sizes that Tailwind does not have are tokens (`text-page-title`, `text-block`,
`text-note`, `text-nav`…).

## Motion

One duration (`--motion-duration`, 150 ms) and two curves: `--motion-ease` (quick start, soft
landing) and `--motion-spring` (the same with a small overshoot, for what is let go of). A few
slower moments have their own tokens (`--motion-duration-settle`, `--motion-duration-panel`). One
rule under `prefers-reduced-motion` switches the movement off, and the pieces that move by script
(`flySlip`, `Odometer`) do nothing or just change.

## Where to see it

`npm run playground` shows the roles, category colours, type, shadows and a motion demo live; the
reference of every component is in [COMPONENTS.md](COMPONENTS.md).
