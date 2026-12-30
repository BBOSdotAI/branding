import type { ComponentDoc } from '../doc-types.ts'

export const doc = {
  name: 'Checkbox',
  kind: 'primitive',
  group: 'forms',
  status: 'stable',
  delivery: 'package',
  description: 'Turns one thing on or off. className, style and hidden go to the label around it, ref and every other prop to the input.',
  related: ['primitive/radio', 'primitive/fieldset'],
  props: {
    label: { type: 'ReactNode', description: 'The text beside the box. It is its name, and a press on it ticks the box.' },
  },
  guidelines: {
    do: {
      positive: 'Write the label as what happens when the box is ticked: "Notify the owner".',
      group: 'Put related checkboxes in a Fieldset with a legend.',
    },
    dont: {
      oneOf: 'Do not use checkboxes to choose one of a few: use radio buttons.',
    },
  },
  a11y: {
    name: 'The text beside the box is its name.',
    touch: 'On a touch screen the row is at least --os-touch (44px) high, even when the theme sets a smaller control.',
  },
  examples: {
    notify: { title: 'Checkbox', code: '<Checkbox label="Notify the owner on Telegram" name="notify" defaultChecked />' },
  },
} satisfies ComponentDoc
