# moss-ui

The **Moss and clay** look as a package for React apps: warm paper with grain, ink, moss green and
clay, serif titles, layered shadows, calm motion, and a few small delights (a number that rolls, a
slip of paper that flies, a stitched toast). Source only: the app compiles it with Vite and
Tailwind 4.

## Use it

```bash
npm install git+https://github.com/valerio-bettini/moss-ui.git   # a tag or commit can follow: …#v0.1.0
```

Vite with `@vitejs/plugin-react` and `@tailwindcss/vite` (Tailwind 4), React 19. Tested in an empty app: installs, builds and renders (paper, serif, green button, category bar, stitched toast).

```css
/* the app's stylesheet */
@import "tailwindcss";
@import "moss-ui/theme.css";     /* theme, tokens, base rules, component classes */
@source "../node_modules/moss-ui/src";   /* so Tailwind sees the classes the components use */
```

```ts
import 'moss-ui/fonts.css'       // Fraunces and Instrument Sans, only used where the system has neither
import { applyTheme, DEFAULT_THEME, trackInputModality } from 'moss-ui'

applyTheme(DEFAULT_THEME)        // data-theme on the root; also write it in index.html for the first paint
trackInputModality()             // data-input="keyboard" | "pointer" on the root: draws the keyboard selection ring
```

`react`, `react-dom`, `tailwindcss` and `lucide-react` are peer dependencies (the app installs them; it also imports the
icons it needs from `lucide-react` and passes them to `Icon`); the font packages come with the package.

## Documentation

| | |
|---|---|
| [docs/COMPONENTS.md](docs/COMPONENTS.md) | Every exported piece: what it is for, when to use it and when not, a typical use |
| [docs/THEMING.md](docs/THEMING.md) | The three layers, what each colour means, category colours, type, motion, how to add a theme |
| `npm run playground` | The same reference as a page (port 5174) with live examples to click |

`COMPONENTS.md` is generated from the data of the playground (`npm run docs`), and a test fails if
they differ or if an export has no entry.

## Rules the code follows

They are enforced by `scripts/rules.ts`, run as tests by `npm run check`.

- **No words.** A component never writes a label: the app passes every text (`closeLabel`,
  `confirmLabel`, …).
- **No app code.** It imports only itself and the packages declared in `package.json`; the icon library (`lucide-react`, a peer dependency) only in `Icon.tsx`; an app imports icons from it to pass them to `Icon`. Data comes in as plain props.
- **Colours are roles.** Components use roles (`bg-accent`, `text-ink`, `bg-category-tint`); colour
  values live only in `src/theme/` (no hex or `rgb()` elsewhere, no arbitrary-value class such as `w-[340px]`). The theme guard checks every theme file.
- **Calm motion.** One duration and two curves; everything is switched off under
  `prefers-reduced-motion`.

## Layout of the source

| Path | What |
|---|---|
| `src/index.ts` | The public entry: everything an app may import |
| `src/ui.css` | Theme files, then `css/tokens.css`, `css/base.css`, `css/components.css` |
| `src/theme/` | Palette, roles, the Moss and clay theme, category colours, colour maths and the guard test |
| `src/*.tsx` | Components |
| `src/*.ts` | Behaviour with no markup: list keys, popover placement, escape layers, input modality, logo turns |
| `scripts/` | The rules above, as pure functions and their tests |
| `playground/` | The documentation page and its data |
| `docs/` | `COMPONENTS.md` (generated) and `THEMING.md` |

## Develop

```bash
npm install
npm run check        # typecheck and tests (theme guard, documentation complete and up to date)
npm run playground   # the page
npm run docs         # rewrite docs/COMPONENTS.md
```

## License

MIT, see [LICENSE](LICENSE).
