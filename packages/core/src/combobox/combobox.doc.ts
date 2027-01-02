import type { ComponentDoc } from '../doc-types.ts'

export const doc = {
  name: 'Combobox',
  kind: 'primitive',
  group: 'forms',
  status: 'experimental',
  delivery: 'package',
  description: 'Type to find one of many choices, or several. className, style and hidden go to the outer element.',
  keywords: 'autocomplete, search select, multi select, typeahead',
  related: ['primitive/select', 'primitive/input', 'component/command-palette'],
  props: {
    label: { type: 'ReactNode', description: 'The name of the field, always visible.' },
    hint: { type: 'ReactNode', description: 'Help under the field.' },
    error: { type: 'ReactNode', description: 'What is wrong and how to fix it. It makes the field invalid.' },
    options: { type: '{ value: string; label: string; disabled?: boolean }[]', description: 'What can be chosen. Each value is used once.' },
    multiple: { type: 'boolean', default: 'false', description: 'Lets the person choose several. Each is a chip in the field.' },
    value: { type: 'string | null, string[] with multiple', description: 'The chosen value, when your code holds it.' },
    defaultValue: { type: 'string | null, string[] with multiple', description: 'The value that is chosen at the start.' },
    onValueChange: { type: '(value) => void', description: 'Called with the new value, or null when the person empties the field.' },
    placeholder: { type: 'string', description: 'An example of what to type.' },
    emptyLabel: { type: 'string', default: "'No results.'", description: 'Shown when no option has the typed text.' },
    openLabel: { type: 'string', default: "'Show the list'", description: 'The name of the button that opens the list.' },
    removeLabel: { type: 'string', default: "'Remove'", description: 'The name of the button on a chip, before the label of the option.' },
    size: { type: "'sm' | 'md' | 'lg'", default: "'md'", description: '28, 36 or 44px high.' },
    disabled: { type: 'boolean', default: 'false', description: 'It cannot be changed.' },
    required: { type: 'boolean', default: 'false', description: 'The form needs a choice.' },
    name: { type: 'string', description: 'Sends the value with the form, under this name.' },
    id: { type: 'string', description: 'The id of the input. Made up when left out.' },
    'aria-describedby': { type: 'string', description: 'More that describes the input, after the error and the hint.' },
    'aria-invalid': { type: 'boolean', description: 'Kept when there is no error.' },
    container: { type: 'HTMLElement | RefObject<HTMLElement>', default: '<body>', description: 'Where the list is added, when a theme is set on a part of the page.' },
  },
  guidelines: {
    do: {
      many: 'Use it when there are more choices than a person wants to read: people, projects, models.',
    },
    dont: {
      few: 'Do not use it for fewer than ten choices: use Select.',
      free: 'Do not use it for free text: only an option can be chosen.',
    },
  },
  a11y: {
    keys: 'The arrow keys move through the list, Enter chooses, Escape closes. In a field with chips, Backspace takes the last one away.',
    description: 'The error and the hint are the description of the field, in that order.',
  },
  examples: {
    one: { title: 'One of many', code: '<Combobox label="Owner" placeholder="Type a name" hint="A person or an agent." options={[{ value: \'lan\', label: \'Lan Tran\' }, { value: \'minh\', label: \'Minh Le\' }, { value: \'publish\', label: \'Publish Agent\' }, { value: \'review\', label: \'Review Agent\' }]} />' },
    several: { title: 'Several', code: '<Combobox multiple label="Labels" defaultValue={[\'docs\', \'design\']} options={[{ value: \'docs\', label: \'Docs\' }, { value: \'design\', label: \'Design\' }, { value: \'backend\', label: \'Backend\' }, { value: \'release\', label: \'Release\' }]} />' },
    error: { title: 'With an error', code: '<Combobox label="Model" error="Choose a model before you start the run." options={[{ value: \'fast\', label: \'Fast\' }, { value: \'deep\', label: \'Deep\' }]} />' },
  },
} satisfies ComponentDoc
