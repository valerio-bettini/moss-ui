import { useRef, useState } from 'react'
import {
  BlurField,
  CheckboxField,
  ColorSwatches,
  DateField,
  EditableTitle,
  FieldGroup,
  FoldedTextArea,
  FormField,
  FormRow,
  ListOption,
  ListToolbar,
  SearchSelect,
  Select,
  TextArea,
  TextField,
  type CategoryColor,
} from '../../src/index.ts'
import type { Group } from '../registry.ts'

function Fields() {
  const [color, setColor] = useState<CategoryColor | null>('moss')
  return (
    <FieldGroup>
      <FormField id="f-name" label="Name">
        <TextField id="f-name" placeholder="A name" />
      </FormField>
      <FormField id="f-date" label="Date">
        <DateField id="f-date" />
      </FormField>
      <FormField id="f-note" label="Note">
        <TextArea id="f-note" grow placeholder="Grows with its text" />
      </FormField>
      <FormField id="f-kind" label="Kind">
        <Select id="f-kind">
          <option>One</option>
          <option>Two</option>
        </Select>
      </FormField>
      <CheckboxField label="A checkbox" />
      <ColorSwatches id="demo-colors" label="Colour" value={color} onChange={setColor} />
    </FieldGroup>
  )
}

function Rows() {
  return (
    <div>
      <ListToolbar add={{ label: 'Add', onClick: () => {} }}>
        A toolbar: filters on the left, Add on the right
      </ListToolbar>
      <FormRow label="A setting" help="One line that says what it does.">
        <CheckboxField label="Enabled" />
      </FormRow>
      <FormRow label="Another">
        <TextField aria-label="Another" />
      </FormRow>
    </div>
  )
}

function Editing() {
  const [title, setTitle] = useState('Click the title to edit it')
  const [text, setText] = useState('A field that saves when it loses focus.')
  const [long, setLong] = useState(
    'A long text that folds to a few lines until it is clicked. '.repeat(8),
  )
  return (
    <div className="flex flex-col gap-3">
      <EditableTitle value={title} label="Title" maxLength={80} onSave={setTitle} />
      <BlurField id="blur-demo" label="Blur field" value={text} maxLength={200} onSave={setText} />
      <FoldedTextArea
        aria-label="Folded"
        value={long}
        onChange={(e) => setLong(e.target.value)}
        moreLabel="More"
        lessLabel="Less"
      />
    </div>
  )
}

const options = ['Ada R.', 'Linus M.', 'Grace H.', 'Alan T.'].map((name, i) => ({
  value: String(i),
  label: name,
}))

function Search() {
  const [value, setValue] = useState<string | null>(null)
  return (
    <div className="w-64">
      <SearchSelect
        id="search-demo"
        label="Person"
        options={options}
        value={value}
        placeholder="Choose a person"
        searchLabel="Search"
        searchPlaceholder="Type to search"
        noMatchLabel="No match"
        clearLabel="Nobody"
        onChange={setValue}
      />
    </div>
  )
}

function Options() {
  const [active, setActive] = useState(0)
  const ref = useRef(null)
  return (
    <div className="flex flex-col gap-2">
      <div
        ref={ref}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown') {
            e.preventDefault()
            setActive((i) => (i + 1) % 3)
          } else if (e.key === 'ArrowUp') {
            e.preventDefault()
            setActive((i) => (i + 2) % 3)
          }
        }}
        className="w-56 rounded-lg border border-line bg-raised p-1"
      >
        {['First', 'Second', 'Third'].map((label, i) => (
          <ListOption
            key={label}
            active={active === i}
            selected={i === 1}
            onHover={() => setActive(i)}
            onChoose={() => setActive(i)}
          >
            {label}
          </ListOption>
        ))}
      </div>
      <span className="text-note text-ink2">
        Focus the list and press Up/Down to see the keyboard selection ring on the active row.
      </span>
    </div>
  )
}

export const forms: Group = {
  id: 'forms',
  title: 'Forms and editing',
  intro:
    'Fields share one look (paper, hairline, a green ring on focus). The app passes every label.',
  entries: [
    {
      id: 'fields',
      title: 'Fields',
      covers: [
        'TextField',
        'DateField',
        'TextArea',
        'Select',
        'FormField',
        'CheckboxField',
        'FieldGroup',
        'ColorSwatches',
      ],
      kind: 'common',
      use: 'Text, date, multi-line, select and checkbox with one look; FormField puts a label over a control; FieldGroup stacks them; ColorSwatches picks a category colour (or none).',
      example: Fields,
    },
    {
      id: 'rows',
      title: 'Toolbar and form rows',
      covers: ['ListToolbar', 'FormRow'],
      kind: 'common',
      use: 'A line above a list with filters on the left and one Add button; a settings row with label and help on the left and the control on the right.',
      example: Rows,
    },
    {
      id: 'editing',
      title: 'Editing in place',
      covers: ['EditableTitle', 'BlurField', 'FoldedTextArea'],
      kind: 'specific',
      use: 'A title that becomes a field on click; a field that saves on blur (quiet or plain: no box until hovered); a long text folded to a few lines.',
      when: 'the thing is edited where it is read, and saving on blur is right (nothing to confirm).',
      avoid: 'forms that need Save and Cancel.',
      example: Editing,
    },
    {
      id: 'search-select',
      title: 'Search select',
      covers: ['SearchSelect', 'SelectOption'],
      kind: 'specific',
      use: 'A choose-one list with a search box, arrow keys and type-ahead, one option that clears the choice.',
      when: 'the list is long enough to need searching (people, streams).',
      avoid: 'two or three options: use Segmented or Select.',
      example: Search,
    },
    {
      id: 'list-option',
      title: 'List option',
      covers: ['ListOption', 'useActiveRowInView'],
      kind: 'behaviour',
      use: 'One row of a custom list (active by hover or keys, with the selection ring when driven by keyboard, selected, muted); useActiveRowInView keeps the active row scrolled into view.',
      when: 'you build your own list box with its own keyboard handling.',
      example: Options,
    },
  ],
}
