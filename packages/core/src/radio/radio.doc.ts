import type { ComponentDoc } from '../doc-types.ts'

export const doc = {
  name: 'Radio',
  kind: 'primitive',
  group: 'forms',
  status: 'stable',
  delivery: 'package',
  description: 'One choice of a few. className, style and hidden go to the label around it, ref and every other prop to the input.',
  related: ['primitive/checkbox', 'primitive/select', 'primitive/fieldset'],
  props: {
    label: { type: 'ReactNode', description: 'The text beside the circle. It is its name, and a press on it chooses it.' },
    name: { type: 'string', description: 'The radios of one name are one choice.' },
  },
  guidelines: {
    do: {
      group: 'Put the radios of one choice in a Fieldset with a legend that says what is chosen.',
      preset: 'Choose the safest one from the start with defaultChecked.',
    },
    dont: {
      long: 'Do not use radios for a long list: use Select.',
    },
  },
  a11y: {
    arrows: 'The arrow keys move inside a group and Tab leaves it, as the browser does it.',
    touch: 'On a touch screen the row is at least --os-touch (44px) high, even when the theme sets a smaller control.',
  },
  examples: {
    scope: { title: 'Radio buttons', code: '<Fieldset legend="Show tasks"><Radio label="My tasks" name="scope" value="mine" defaultChecked /><Radio label="Whole team" name="scope" value="team" /></Fieldset>' },
  },
} satisfies ComponentDoc
