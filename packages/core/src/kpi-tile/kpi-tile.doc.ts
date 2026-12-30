import type { ComponentDoc } from '../doc-types.ts'

export const doc = {
  name: 'KpiTile',
  kind: 'primitive',
  group: 'cards',
  status: 'stable',
  delivery: 'package',
  description: 'One number that matters, and how it changed.',
  keywords: 'metric, stat, number',
  related: ['primitive/line-chart', 'primitive/card', 'screen/task-dashboard'],
  props: {
    label: { type: 'ReactNode', description: 'What is counted.' },
    value: { type: 'ReactNode', description: 'The number, formatted by the project.' },
    change: { type: 'ReactNode', description: 'How it moved, and compared with which period.' },
  },
  guidelines: {
    do: { period: 'Say which period the change is compared with.' },
    dont: { colour: 'Do not colour a change up or down: more is not always better.' },
  },
  a11y: {
    order: 'It is read in the order it is shown: what is counted, the number, the change.',
  },
  examples: {
    basic: { title: 'A number and its change', code: '<KpiTile label="Open tasks" value="128" change="+8 vs last week" />' },
    alone: { title: 'The number alone', code: '<KpiTile label="Blocked" value={6} />' },
  },
} satisfies ComponentDoc
