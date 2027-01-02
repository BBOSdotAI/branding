import type { ComponentDoc } from '../doc-types.ts'

export const doc = {
  name: 'SegmentedControl',
  kind: 'primitive',
  group: 'actions',
  status: 'experimental',
  delivery: 'package',
  description: 'Two to five choices side by side, where one is always chosen.',
  keywords: 'toggle group, button group, view switcher',
  related: ['primitive/tabs', 'primitive/radio', 'primitive/select'],
  props: {
    label: { type: 'string', description: 'The name of the group for screen readers.' },
    options: { type: '{ value: string; label: string; icon?: ReactNode; disabled?: boolean }[]', description: 'The choices, in their order. An icon is an svg of 14px.' },
    value: { type: 'string', description: 'The chosen value, when your code holds it.' },
    defaultValue: { type: 'string', default: 'the first option', description: 'The value that is chosen at the start.' },
    onValueChange: { type: '(value: string) => void', description: 'Called with the new value.' },
    size: { type: "'sm' | 'md' | 'lg'", default: "'md'", description: '28, 36 or 44px high. On a touch screen every choice is at least 44px high.' },
    iconOnly: { type: 'boolean', default: 'false', description: 'Shows only the icons. The labels stay for screen readers and as a title.' },
    name: { type: 'string', description: 'Sends the value with the form, under this name.' },
  },
  guidelines: {
    do: {
      view: 'Use it to change how the same content is shown: list or board, day or week.',
      short: 'Keep the labels to one or two words.',
    },
    dont: {
      many: 'Do not put more than five choices in it: use Select.',
      pages: 'Do not use it to show other content with each choice: use Tabs.',
    },
  },
  a11y: {
    radios: 'The choices are native radio buttons: Tab reaches the chosen one, the arrow keys move the choice.',
    motion: 'The thumb slides to the new choice. With reduced motion it is there at once.',
  },
  examples: {
    view: { title: 'Two views', code: '<SegmentedControl label="View" options={[{ value: \'board\', label: \'Board\' }, { value: \'list\', label: \'List\' }, { value: \'timeline\', label: \'Timeline\' }]} />' },
    sizes: { title: 'Sizes', code: '<><SegmentedControl label="Small" size="sm" options={[{ value: \'day\', label: \'Day\' }, { value: \'week\', label: \'Week\' }]} /><SegmentedControl label="Medium" options={[{ value: \'day\', label: \'Day\' }, { value: \'week\', label: \'Week\' }]} /><SegmentedControl label="Large" size="lg" options={[{ value: \'day\', label: \'Day\' }, { value: \'week\', label: \'Week\' }]} /></>' },
    disabled: { title: 'One that is not ready', code: '<SegmentedControl label="Run on" options={[{ value: \'cloud\', label: \'Cloud\' }, { value: \'local\', label: \'This computer\', disabled: true }]} />' },
  },
  playground: { code: '<SegmentedControl label="View" options={[{ value: \'board\', label: \'Board\' }, { value: \'list\', label: \'List\' }, { value: \'timeline\', label: \'Timeline\' }]} />', props: ['size'] },
} satisfies ComponentDoc
