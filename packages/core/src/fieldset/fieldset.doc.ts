import type { ComponentDoc } from '../doc-types.ts'

export const doc = {
  name: 'Fieldset',
  kind: 'primitive',
  group: 'forms',
  status: 'stable',
  delivery: 'package',
  description: 'A named group of checkboxes or radios, in a row that wraps.',
  related: ['primitive/checkbox', 'primitive/radio'],
  props: {
    legend: { type: 'ReactNode', description: 'The name of the group, always visible.' },
  },
  guidelines: {
    do: {
      question: 'Name what the group is about: "Show tasks", "Approval required for".',
      lock: 'Use disabled to lock every control inside at once. A disabled control is not sent with the form, so lock it only after the values have been read.',
    },
    dont: {
      single: 'Do not wrap a single checkbox: its own text is enough.',
    },
  },
  a11y: {
    group: 'The screen reader reads the legend with the controls of the group.',
  },
  examples: {
    group: { title: 'Group of checkboxes', code: '<Fieldset legend="Notifications"><Checkbox label="Due tomorrow" defaultChecked /><Checkbox label="Ready for review" /></Fieldset>' },
  },
} satisfies ComponentDoc
