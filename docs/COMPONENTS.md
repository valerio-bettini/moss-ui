# Components

<!-- Generated from playground/groups by `npm run docs`; do not edit by hand. -->

Every piece the package exports, by what it is for. The live version, with examples you can click, is the playground (`npm run playground`).

- [Foundations](#foundations)
- [Buttons, choices and links](#buttons-choices-and-links)
- [Chips, signs and text](#chips-signs-and-text)
- [Surfaces and containers](#surfaces-and-containers)
- [Forms and editing](#forms-and-editing)
- [Overlays and toasts](#overlays-and-toasts)
- [Page structure and navigation](#page-structure-and-navigation)
- [Materials and delights](#materials-and-delights)
- [Behaviour helpers](#behaviour-helpers)

## Foundations

The theme, the colours, the type, the shadows and the motion: what every component is made of. Colours are roles; a component never writes a colour value.

### Theme

*foundation* · `THEMES`, `ThemeName`, `DEFAULT_THEME`, `DARK_THEME`, `applyTheme`, `systemTheme`, `followSystemTheme`

Two built-in themes: moss-clay (warm paper with grain, umber ink, deep moss green, clay and violet) and moss-clay-dark (Warm Peat: dark warm paper, parchment ink and luminous moss). A third theme is another theme-<name>.css file with its own [data-theme] block; the guard test checks its contrast.

**Use it when** you start an app: write data-theme on the root of index.html (so the first paint is right), call followSystemTheme() to follow the OS preference, or call applyTheme to switch explicitly.

```tsx
import { applyTheme, DARK_THEME, followSystemTheme } from 'moss-ui'
const stop = followSystemTheme()
// or pick one explicitly:
applyTheme(DARK_THEME)
```

### Colour roles

*foundation*

Every colour is a role with one meaning: the accent is for actions and where you are; warm is for emphasis such as In progress; blocked, recheck and done are the signals; tertiary (a calm violet) is for what is neither. Use the role as a Tailwind class (bg-accent, text-ink2, border-line).

**Not for** writing a hex or rgb value in a component: the theme guard fails on it in the theme files, and roles are enough everywhere else.

### Category colours

*for one purpose* · `CATEGORY_COLORS`, `CategoryColor`, `isCategoryColor`

Ten named colours for telling things apart: areas, teams, projects, streams. Each has a solid colour, a light tint and an edge.

**Use it when** the app has a closed list of things that deserve a colour each, and the colour carries meaning (a bar on a card, a dot beside a name, a book on a shelf). Store the name, never the value.

**Not for** decoration, or a status (statuses have their own signals).

```tsx
<Card categoryColor="teal">…</Card>
<ColorDot color="plum" />
isCategoryColor(value) // from data you do not trust
```

### Type

*foundation*

A serif (Iowan Old Style, then Fraunces) for titles and names; a sans (Avenir Next, then Instrument Sans) for everything else; figures line up in tables and times.

### Shadows

*foundation*

Layered shadows give depth in steps: card (a row), raised (a container), lift (hovered), float (a popover or dialog), sunken (a well), key (a keycap).

### Motion

*foundation*

One duration (--motion-duration) and two curves: --motion-ease (quick start, soft landing) and --motion-spring (the same with a small overshoot, for what is let go of). Everything is switched off by one rule under prefers-reduced-motion.

**Not for** a new curve or duration for one component; add a token and say why.

### Keyboard or pointer

*behaviour, no markup* · `trackInputModality`, `InputModality`

Writes data-input="keyboard" or "pointer" on the root. The keyboard selection ring and the actions of the selected row show only while the keyboard drives; never at load, never after a click.

**Use it when** the app has lists driven by keys (j and k). Call it once at start.

```tsx
import { trackInputModality } from 'moss-ui'
trackInputModality()
```

## Buttons, choices and links

What a person presses. The look is shared; what each is for is up to the app. The buttons here show a typical use.

### Button

*common piece* · `Button`, `ButtonVariant`

A text button, with an optional icon; five looks: primary, large, small, link and icon-only (a small square with a soft border).

**Typical use:** primary for the one main action of a form, small for actions on rows and toolbars, link for a quiet "Discard", icon for Close (an example, not a rule).

```tsx
<Button icon="add" variant="small" onClick={add}>{labels.add}</Button>
```

### Confirm button

*for one purpose* · `ConfirmButton`

A button that asks before it acts: the first click arms it, a bar starts full and empties right to left, and a second click before it is empty confirms. Esc or time disarms it.

**Use it when** the action cannot be undone (delete, remove, disconnect) and a dialog would be too heavy.

**Not for** actions that can be undone, or a destructive action inside a long flow that already asks.

### Copy button

*for one purpose* · `CopyButton`

Copies a text to the clipboard from an icon button; the icon turns into a tick for a moment, and the tooltip says it worked or failed. The app passes all three words.

**Use it when** a short value (an email, a path, an id) is worth copying.

### Segmented choice

*common piece* · `Segmented`, `SegmentOption`

One choice among a few, on one line; each segment says what it is and what it means now.

**Typical use:** choosing which time zone is the active one (an example, not a rule).

### Filter chips

*common piece* · `FilterBar`, `FilterChip`

A row of chips that filter a list; the active one is filled, a dashed one adds a choice, and one can be a real on/off switch.

### Links

*common piece* · `TextLink`, `NameLink`, `MoreLink`, `ChipLink`, `RevealToggle`, `LinkRow`, `isPlainClick`

Links that stay inside the app on a plain click and open a new tab on ctrl or cmd click: in text, as a name, as a quiet "see more", on a chip, as a row with a caption. A reveal toggle shows or hides a folded list.

```tsx
onClick={(e) => isPlainClick(e) && (e.preventDefault(), navigate(href))}
```

## Chips, signs and text

Small things that say something: a name on a tint, a count, a state, a word in a signal colour. A colour is never the only signal: a word or an icon always comes with it.

### Chips

*common piece* · `Chip`, `CategoryChip`, `CategoryPickChip`, `PersonChip`, `Tag`

A label in a pill: neutral, with an icon, small, tinted in a category colour, a person (soft clay tint, optionally removable), or a stronger tag for the kind of a thing.

**Typical use:** a Stream on a card, a person on a note, "Led" on a contribution (an example, not a rule).

### Sub-category chip

*for one purpose* · `SubCategoryChip`

A sub-category belonging to a category: rectangular with small corners, a 1.5px border in the category colour, a solid dot before the label and a neutral surface so it stands apart from CategoryChip and PersonChip even without colour.

**Use it when** an item belongs to a category and sits beside CategoryChip and PersonChip, read-only or removable (with onRemove and removeLabel) and optionally marked selected.

**Not for** using it as a clickable filter toggle (use FilterChip instead).

```tsx
<SubCategoryChip color="teal">typography</SubCategoryChip>
```

### Counts, badges, dots and status

*common piece* · `CountBadge`, `OrderBadge`, `DueDot`, `StatusIndicator`, `Monogram`, `ColorDot`, `KeyHint`

A count beside a label, a number in a circle, a small dot for "look again", a status dot with a tooltip reachable by focus, initials on a coin, a colour dot, a keycap.

### Signals, references and key hints

*common piece* · `Signal`, `InlineRef`, `KeyHints`

Short status text in a signal colour, always a word and optionally an icon. A reference written in a text is a link when it is known and plain when not. Key hints say the keys of a list once, in a quiet line.

### Category colour helpers

*behaviour, no markup* · `categoryStyle`, `CATEGORY_BAR`, `CATEGORY_TINT`, `CATEGORY_EDGE`, `cx`

categoryStyle points --category at one colour; the three class strings draw it as a tint, a bar on the left edge or an edge on top. cx joins class names.

**Use it when** you build your own element that must take a category colour like a Card does.

```tsx
<div className={cx(CATEGORY_BAR, 'rounded-lg border')} style={categoryStyle(color)} />
```

### Icons

*common piece* · `Icon`, `IconName`, `IconSource`, `IconComponent`, `ICON_NAMES`

A line icon in the theme: its size, thin stroke and the colour of the text around it. Any icon of lucide-react is passed as a component (<Icon name={Calendar} />); a few built-in names (add, close, done…) are the ones the components of this package draw themselves. Every `icon` prop of the other pieces takes either.

**Not for** drawing an svg of your own beside text: the measures and the tone of an icon come from Icon.

### Headings and paragraphs

*common piece* · `Heading`, `Paragraph`

Serif headings in four sizes (page, lead, block, section) and a paragraph in the secondary ink. The level (1 to 3) is the document structure; the size is the look.

## Surfaces and containers

Paper-like surfaces: a soft border and a layered shadow, a tint or an edge in a category colour, a lift when it is picked up.

### Card

*common piece* · `Card`

The one surface. Sizes (table, flat, row, cell, panel, message, dialog, empty, board…) set padding and radius; props add a selected ring, a category bar or top edge, a tint, an alert edge, a lift.

**Typical use:** item rows, stream cards, the board cards, every panel (an example, not a rule).

### Section cards and eyebrow sections

*common piece* · `SectionCard`, `EyebrowSection`

A card with a title (and icon, meta, sub line), optionally the hero of the page; or a small-caps title over plain content with a rule.

**Typical use:** the cards of Today and Progress; the groups of Settings (an example, not a rule).

### Page header

*common piece* · `PageHeader`

The title of a page with a subtitle and an aside; with a category colour it becomes a tinted band with a bar.

**Typical use:** the top of Streams, Stream and People (an example, not a rule).

### Empty, message and invitation

*common piece* · `EmptyCard`, `MessageCard`, `Invitation`

An empty page that says what goes here and offers the one action that fills it; a calm error with one action; a quiet strip that invites a step.

**Not for** celebrating or scolding: the texts stay warm and plain.

### Column

*for one purpose* · `Column`

A sunken column with a title, a count and an optional action, made for cards that can be dropped in it.

**Use it when** you have a board of columns that take dragged cards.

**Not for** a plain list: use Card rows.

### Panel and detail pane

*common piece* · `Panel`, `DetailPane`

A side panel that sticks while the page scrolls, with a title, a close button and a footer outside the scroll; or a bare sticky pane for any content.

**Typical use:** the item panel beside a list (an example, not a rule).

### Done band and action bar

*common piece* · `DoneBand`, `DoneBandRow`, `ActionBar`

Finished things as slim lines under a fading rule; a bar of actions stuck to the bottom of a long form.

## Forms and editing

Fields share one look (paper, hairline, a green ring on focus). The app passes every label.

### Fields

*common piece* · `TextField`, `DateField`, `TextArea`, `Select`, `FormField`, `CheckboxField`, `FieldGroup`, `ColorSwatches`

Text, date, multi-line, select and checkbox with one look; FormField puts a label over a control; FieldGroup stacks them; ColorSwatches picks a category colour (or none).

### Toolbar and form rows

*common piece* · `ListToolbar`, `FormRow`

A line above a list with filters on the left and one Add button; a settings row with label and help on the left and the control on the right.

### Editing in place

*for one purpose* · `EditableTitle`, `BlurField`, `FoldedTextArea`

A title that becomes a field on click; a field that saves on blur (quiet or plain: no box until hovered); a long text folded to a few lines.

**Use it when** the thing is edited where it is read, and saving on blur is right (nothing to confirm).

**Not for** forms that need Save and Cancel.

### Search select

*for one purpose* · `SearchSelect`, `SelectOption`

A choose-one list with a search box, arrow keys and type-ahead, one option that clears the choice.

**Use it when** the list is long enough to need searching (people, streams).

**Not for** two or three options: use Segmented or Select.

### List option

*behaviour, no markup* · `ListOption`, `useActiveRowInView`

One row of a custom list (active by hover or keys, with the selection ring when driven by keyboard, selected, muted); useActiveRowInView keeps the active row scrolled into view.

**Use it when** you build your own list box with its own keyboard handling.

## Overlays and toasts

Things that sit above the page. Esc closes only the topmost one.

### Modal

*common piece* · `Overlay`, `ModalHeader`, `ModalSection`, `ButtonRow`

A dialog over a veil: a header with Close, sections under fading rules, a row of buttons at the end.

### Popover

*common piece* · `Popover`, `Placement`, `placePopover`

A box anchored to an element, placed under it (or above when there is no room), closed by Esc or a click outside. placePopover only computes the position.

### Note slip

*for one purpose* · `NoteSlip`

A riveted paper slip with ruled lines anchored to an element, for reading a short description or reference note in place; Esc or a click outside closes it.

**Use it when** tapping a chip or compact item should reveal its full name and description without leaving the screen or opening a full modal.

**Not for** interactive forms or multi-action menus (use Overlay or Popover instead).

### Toast

*for one purpose* · `Toast`

A strip of paper, stitched, with two domed rivets, that drops from the header and goes back up. Info or error tone.

**Use it when** a short fact about something that just happened (saved, copied, could not save) and nothing needs a click.

**Not for** anything that needs a decision, and long messages.

### Escape layers

*behaviour, no markup* · `useEscapeLayer`, `closeTopLayer`

A stack of open layers: Esc closes the one opened last. Register yours with useEscapeLayer; closeTopLayer is what the Esc key calls.

**Use it when** you add your own layer that must close with Esc after the ones above it.

## Page structure and navigation

The frame of an app: header with a logo that turns, navigation, a centred column, a footer, and columns.

### App shell, header, navigation, footer

*common piece* · `AppShell`, `PageMain`, `PageWidth`, `Header`, `NavBar`, `NavDivider`, `NavItem`, `NavMenu`, `NavMenuItem`, `Footer`, `FooterLink`, `turnLogo`

AppShell stacks header, main and footer. The header has the logo wheel (turnLogo() turns it an eighth), the nav items (icon, active pill, key hint, count) and any control. NavMenu groups several pages behind one item: it opens a list and, while one of its pages is open, shows the name of that page. PageMain gives a column of width page, reading, board or fill.

**Typical use:** every page; the wheel turns when something is captured (an example, not a rule).

### Centered main

*common piece* · `CenteredMain`

A main area that centres its content, for the first screen before the app has anything to show.

### Rail and side columns

*common piece* · `RailColumns`, `SideColumns`, `RAIL_SURFACE`, `RAIL_WIDTH`

A main column with a sunken rail at its right, or with a side column of the panel width.

### Section nav and stepper

*common piece* · `SectionNav`, `NavSection`, `Stepper`

Sections of one page as side links or tabs; a row of steps with the current one marked, any can be clicked.

**Typical use:** Settings sections; Week start steps (an example, not a rule).

### Timeline: axis, rows and dots

*for one purpose* · `Timeline`, `TimelineItem`, `TimelineDot`, `TimelineConfig`, `DotConfig`, `AxisConfig`

A vertical list of things in order on one axis: a dot for each row, the axis running through them and ending in a flat bar. Rows can be any height and hold anything; the axis and the dots share their measures, so a bigger dot or a taller row stays on the axis. What it looks like is said once, in `config` when the timeline is created: the kinds of dot rows can pick by name (solid or hollow, with or without an icon, three tones, three sizes, flat or in relief, pulsing), and whether the axis tells what is behind us (full) from what is ahead (light or dashed).

**Use it when** Things that happen one after another and are read top to bottom: a day, a history, steps. Put the kinds of dot in `config.dots` and let each row say `dot="over"`; mark finished rows `over` for the progress axis; give `config.lead` a width for a time or date before the dots; put your own look (border, background) on the item.

**Not for** A list with no order or no time, or a checklist: a hollow dot reads as a checkbox, so do not use it for a thing that is done. The dot carries no colour of a category.

**Typical use:** The meetings of a day: the time as lead, a quiet small dot once one is over, a pulsing one for the next. (an example, not a rule).

### Resize handle

*for one purpose* · `ResizeHandle`

The bar at the bottom edge of a block whose height is its size, such as a duration on a timeline: dragged down it lengthens the block, up it shortens it, in steps; the arrow keys do the same. While it is dragged it reports the size now so the block follows the pointer, and on release it gives the size on the step.

**Use it when** A block on a time axis whose length the person sets by hand. Set the block's own height from the value (`pxPerUnit` pixels a unit) and from `onDrag` while dragging; keep the value in the app.

**Not for** A size that is typed or picked from a list (use a field), or a block that is resized from a corner or sideways: it only moves up and down.

**Typical use:** The length of an exercise in a training plan, in steps of five minutes. (an example, not a rule).

## Materials and delights

The physical details: paper, tape, a thread, a book, a number that rolls, a slip that flies. Each one is rare or small on purpose, and calm. Under reduced motion they just change.

### Odometer

*for one purpose* · `Odometer`

A number that rolls to its new value like a mechanical counter: up when it grows, down when it shrinks.

**Use it when** a count the person can change or that changes as they work (a count of open things).

**Not for** a number that updates on a timer or in a long list: it would never rest.

### Slip flight

*for one purpose* · `flySlip`

A small slip of paper that flies from one element to another, then the target pulses. Nothing happens under reduced motion or when an element is missing.

**Use it when** something the person just made lands somewhere they can see (a note goes to the inbox).

**Not for** repeated actions in a row, and anything where the target is off screen.

### Done mark, toggle, progress, numeral

*for one purpose* · `DoneMark`, `DoneToggle`, `DoneProgress`, `ProgressRing`, `Numeral`

The done check pops once when it turns done and is drawn like ink; the toggle is a button around it; a ring fills with progress; a numeral sits in plain or tile form.

**Use it when** a thing can be finished and the person finishes it by hand.

**Not for** streaks, scores, anything that counts across days.

### Tape, tag, notebook, book, monogram

*for one purpose* · `Tape`, `HangingTag`, `NotebookPage`, `Book`, `Monogram`

Paper things: a strip of tape, a tag hanging by a string, a page with a thread and holes, a small book with the initial of its name on the cover, a coin with initials.

**Use it when** a thing is a physical object in the story of the app (a note, a collection, a person).

**Not for** stacking them on one surface: one material per surface.

### Vignettes

*for one purpose* · `Vignette`, `VignetteName`

Small line drawings of desk objects for empty states: tray, notebook, compass, chairs, calendar.

**Use it when** an empty page needs something to look at above its words.

## Behaviour helpers

Code with no markup: the small rules of keyboard lists.

### List keys

*behaviour, no markup* · `isNavKey`, `NavKey`, `moveIndex`, `extendTypeAhead`, `typeAheadIndex`, `focusAtEnd`

isNavKey tells arrows, Home and End; moveIndex moves the active row (wrapping); extendTypeAhead and typeAheadIndex find a row by the letters typed within 700 ms; focusAtEnd puts the caret after the text.

**Use it when** you write your own list that is used by keyboard.

```tsx
if (isNavKey(e.key)) setIndex(moveIndex(index, e.key, count))
```
