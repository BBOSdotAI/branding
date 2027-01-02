import type { ComponentDoc } from '../doc-types.ts'

export const doc = {
  name: 'Select',
  kind: 'primitive',
  group: 'forms',
  status: 'stable',
  delivery: 'package',
  description: 'One choice from a list. With option elements inside it is the select of the browser, and ref and every other prop go to the select. With options it is a button with a list that we draw, and ref goes to the button. className, style and hidden go to the outer element.',
  keywords: 'dropdown, picker, listbox',
  related: ['primitive/radio', 'primitive/combobox', 'primitive/input', 'component/command-palette'],
  props: {
    label: { type: 'ReactNode', description: 'The name of the field, always visible.' },
    hint: { type: 'ReactNode', description: 'Help under the field.' },
    error: { type: 'ReactNode', description: 'What is wrong and how to fix it. It makes the field invalid.' },
    size: { type: "'sm' | 'md' | 'lg' | number", default: "'md'", description: '28, 36 or 44px high. On a touch screen each is at least 44px. A number is the size attribute of the browser, in rows.' },
    options: { type: '({ value, label, description?, meta?, icon?, disabled? } | { label, options })[]', description: 'The rows of a list that we draw, also in groups: a line under the label, a short fact at the end, an svg of 16px before it. Leave it out for option elements. The props below work only with it, apart from name, disabled and required.' },
    value: { type: 'string | null', description: 'The chosen value, when your code holds it. null: nothing is chosen.' },
    defaultValue: { type: 'string | null', default: 'null', description: 'The value that is chosen at the start.' },
    onValueChange: { type: '(value: string) => void', description: 'Called with the new value.' },
    placeholder: { type: 'string', default: "'Choose'", description: 'Shown while nothing is chosen.' },
    name: { type: 'string', description: 'Sends the value with the form, under this name.' },
    disabled: { type: 'boolean', default: 'false', description: 'Nothing can be chosen.' },
    required: { type: 'boolean', default: 'false', description: 'The form is not sent before something is chosen.' },
    container: { type: 'HTMLElement | RefObject', default: '<body>', description: 'Where the list is added, for a theme on a part of the page. Pass the ref, not ref.current.' },
  },
  guidelines: {
    do: {
      many: 'Use it for a list too long for radio buttons.',
      plain: 'Use option elements for plain words, above all on a phone: the browser shows its own picker there. Use options where a row needs a description, a fact or an icon.',
    },
    dont: {
      few: 'Do not use it to choose between two or three things the person should compare: use radio buttons.',
      search: 'Do not use it for more than about twenty choices: use Combobox, where the person can type.',
    },
  },
  a11y: {
    native: 'With option elements the browser draws the list, so the keyboard and the screen reader work as everywhere else.',
    keyboard: 'With options: the arrow keys, Home and End move, typing goes to a row, Enter chooses, and Escape closes and gives the focus back.',
    touch: 'On a touch screen the field is at least --os-touch (44px) high and its text at least 16px.',
  },
  examples: {
    priority: { title: 'Select', code: '<Select label="Priority" name="priority" defaultValue="P2"><option value="P0">P0 Critical</option><option value="P1">P1 High</option><option value="P2">P2 Normal</option><option value="P3">P3 Low</option></Select>' },
    options: { title: 'With groups and descriptions', code: '<Select label="Model" name="model" defaultValue="balanced" options={[{ label: \'Everyday\', options: [{ value: \'fast\', label: \'Fast\', description: \'Short answers and small edits\', meta: \'8k\' }, { value: \'balanced\', label: \'Balanced\', description: \'Most tasks\', meta: \'32k\' }] }, { label: \'Long work\', options: [{ value: \'deep\', label: \'Deep\', description: \'Plans, reviews and long files\', meta: \'128k\' }, { value: \'private\', label: \'Deep, private\', description: \'Not included in this plan\', meta: \'128k\', disabled: true }] }]} />' },
  },
} satisfies ComponentDoc
