import type { ComponentDoc } from '../doc-types.ts'

export const doc = {
  name: 'Slider',
  kind: 'primitive',
  group: 'forms',
  status: 'experimental',
  delivery: 'package',
  description: 'Choose a number, or a range, by dragging.',
  keywords: 'range, track',
  related: ['primitive/input', 'primitive/progress'],
  props: {
    label: { type: 'ReactNode', description: 'The name of the value, always visible.' },
    value: { type: 'number | number[]', description: 'The value, when your code holds it: one number, or the two ends of a range.' },
    defaultValue: { type: 'number | number[]', default: 'min', description: 'The value at the start. A range needs it, or value.' },
    onValueChange: { type: '(value) => void', description: 'Called while the person drags.' },
    min: { type: 'number', default: '0', description: 'The smallest value.' },
    max: { type: 'number', default: '100', description: 'The largest value.' },
    step: { type: 'number', default: '1', description: 'The smallest change.' },
    format: { type: '(value: number) => string', default: 'String', description: 'How the number is written, such as with its unit. Screen readers say the same.' },
    rangeLabels: { type: '[string, string]', default: "['Minimum', 'Maximum']", description: 'The names of the two ends of a range, for screen readers.' },
    disabled: { type: 'boolean', default: 'false', description: 'It cannot be changed.' },
    name: { type: 'string', description: 'Sends the value with the form, under this name.' },
  },
  guidelines: {
    do: {
      feel: 'Use it when the place between two ends matters more than the exact number.',
      unit: 'Write the unit with format: "60%", "35 USD".',
    },
    dont: {
      exact: 'Do not use it for a number that must be exact: use Input with type="number".',
    },
  },
  a11y: {
    keys: 'The arrow keys change the value by one step, Page Up and Page Down by ten, Home and End go to the ends.',
    touch: 'On a touch screen the area that takes the finger is --os-touch (44px) high.',
  },
  examples: {
    basic: { title: 'One number', code: '<Slider label="Creativity" defaultValue={60} format={(value) => `${value}%`} />' },
    steps: { title: 'In steps', code: '<Slider label="Retries" defaultValue={2} max={5} />' },
    range: { title: 'A range', code: '<Slider label="Budget" defaultValue={[20, 65]} format={(value) => `${value} USD`} />' },
    disabled: { title: 'Disabled', code: '<Slider label="Creativity" defaultValue={40} disabled />' },
  },
} satisfies ComponentDoc
