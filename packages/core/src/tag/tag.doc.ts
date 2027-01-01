import type { ComponentDoc } from '../doc-types.ts'

export const doc = {
  name: 'Tag',
  kind: 'primitive',
  group: 'feedback',
  status: 'stable',
  delivery: 'package',
  description: 'A neutral label, such as a project, a team or a version. It also marks what is overdue.',
  keywords: 'chip, label',
  related: ['component/badge', 'component/priority-tag'],
  props: {
    overdue: { type: 'boolean', default: 'false', description: 'Past its due date: the tag is inverted.' },
  },
  guidelines: {
    do: { words: 'Say how late in the text of an overdue tag, such as "Overdue 2 days".' },
    dont: { status: 'Do not use it for a status or a priority: use StatusBadge or PriorityTag.' },
  },
  a11y: {
    color: 'The text carries the meaning, not the look.',
  },
  examples: {
    labels: { title: 'Labels', code: '<><Tag>AgentOS</Tag><Tag>Gateway</Tag><Tag>v1.0.0</Tag></>' },
    overdue: { title: 'Overdue', code: '<Tag overdue>Overdue 2 days</Tag>' },
  },
  playground: { code: '<Tag>AgentOS</Tag>', props: ['overdue'] },
} satisfies ComponentDoc
