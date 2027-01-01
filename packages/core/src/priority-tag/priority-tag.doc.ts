import type { ComponentDoc } from '../doc-types.ts'

export const doc = {
  name: 'PriorityTag',
  kind: 'component',
  group: 'feedback',
  status: 'stable',
  delivery: 'package',
  description: 'How much a task matters.',
  whenToUse: ['Beside a task, where people choose what to do first.'],
  whenNotToUse: ['For where the work stands: use a StatusBadge.', 'When every task has the same priority: it says nothing then.'],
  related: ['component/badge', 'primitive/tag', 'component/task-card'],
  props: {
    priority: { type: "'p0' | 'p1' | 'p2' | 'p3'", description: 'Sets the colour and the English label.' },
  },
  guidelines: {
    do: { words: 'Keep the P number in your own words: people compare tasks by it.' },
    dont: { status: 'Do not use it for where the work stands: use StatusBadge.' },
  },
  a11y: {
    color: 'The text says the priority, so colour is never the only signal.',
  },
  examples: {
    all: { title: 'Task priority', code: '<><PriorityTag priority="p0" /><PriorityTag priority="p1" /><PriorityTag priority="p2" /><PriorityTag priority="p3" /></>' },
    translated: { title: 'In another language', code: '<PriorityTag priority="p1">P1 Cao</PriorityTag>' },
  },
  playground: { code: '<PriorityTag priority="p1" />', props: ['priority'] },
} satisfies ComponentDoc
