import type { ComponentDoc } from '../doc-types.ts'

export const doc = {
  name: 'StatusBadge',
  kind: 'component',
  group: 'feedback',
  status: 'stable',
  delivery: 'package',
  description: 'The status of a task.',
  keywords: 'status chip, pill, label',
  whenToUse: ['Wherever a task shows where its work stands.'],
  whenNotToUse: ['For what an agent is doing: use an AgentStatus.', 'For how much a task matters: use a PriorityTag.'],
  related: ['component/agent-status', 'component/priority-tag', 'primitive/tag', 'component/task-card'],
  props: {
    status: { type: "'backlog' | 'todo' | 'progress' | 'review' | 'done' | 'blocked'", description: 'Sets the colour of the dot and the English label.' },
    as: { type: "'span' | 'h2'", default: "'span'", description: 'Use h2 at the head of a board column.' },
  },
  guidelines: {
    do: { words: 'Keep the text: the dot carries the colour, the text the meaning.' },
    dont: { priority: 'Do not use a status for priority: P0 does not mean Blocked.' },
  },
  a11y: {
    color: 'Colour is never the only signal.',
  },
  examples: {
    all: { title: 'Task status', code: '<><StatusBadge status="backlog" /><StatusBadge status="progress" /><StatusBadge status="done" /></>' },
    translated: { title: 'In another language', code: '<StatusBadge status="review">Đang duyệt</StatusBadge>' },
  },
  playground: { code: '<StatusBadge status="progress" />', props: ['status'] },
} satisfies ComponentDoc
