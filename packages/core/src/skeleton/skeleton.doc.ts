import type { ComponentDoc } from '../doc-types.ts'

export const doc = {
  name: 'Skeleton',
  kind: 'primitive',
  group: 'feedback',
  status: 'stable',
  delivery: 'package',
  description: 'Bars that hold the place of the content to come, so that the page does not jump.',
  keywords: 'loading, loader, placeholder, spinner',
  related: ['primitive/empty-state', 'screen/run-history'],
  props: {
    label: { type: 'string', description: 'What is loading, for the screen reader: "Loading tasks".' },
    lines: { type: 'number', default: '3', description: 'How many bars.' },
  },
  guidelines: {
    do: {
      shape: 'Put it where the content will be, such as inside a Card.',
    },
    dont: {
      unknown: 'Do not use it when the shape of the result is not known, such as while an agent works.',
    },
  },
  a11y: {
    status: 'It is a status with a text that is not shown. Not every screen reader announces a status that appears together with its text.',
    motion: 'With reduced motion the bars do not pulse.',
  },
  examples: {
    card: { title: 'Loading', code: '<Card><Skeleton label="Loading tasks" /></Card>' },
  },
} satisfies ComponentDoc
