import type { ComponentDoc } from '../doc-types.ts'

export const doc = {
  name: 'TaskProgress',
  kind: 'component',
  group: 'cards',
  status: 'stable',
  delivery: 'package',
  description: 'How far a run is, in steps that are really finished.',
  keywords: 'progress bar, steps',
  whenToUse: ['For a run with a known number of steps, when how far it is matters more than what it did.'],
  whenNotToUse: ['To show each step, who took it and why it stopped: use a RunTimeline.', 'When the total is not known: use an AgentStatus.'],
  related: ['component/task-card', 'screen/ai-chat', 'component/run-timeline', 'component/agent-status'],
  props: {
    title: { type: 'string', description: 'The task. It also names the bar.' },
    done: { type: 'number', description: 'Steps finished now.' },
    total: { type: 'number', description: 'All steps. With 0 or less there is no bar.' },
    unit: { type: 'string', default: "'steps'", description: 'Your own word for what is counted.' },
    icon: { type: 'ReactNode', description: 'An svg with its own size, next to the title.' },
    titleAs: { type: "'h2' | 'h3'", default: "'h3'", description: 'The level of the heading. The look stays the same.' },
  },
  guidelines: {
    do: { real: 'Move it only when a step is finished.' },
    dont: { guess: 'Do not show it when the total is not known: show an AgentStatus of running.' },
  },
  a11y: {
    bar: 'The bar has the title as its name and tells its value. The same numbers are written above it.',
  },
  examples: {
    basic: { title: 'Task progress', code: '<TaskProgress title="Competitor report" done={3} total={5} />' },
    unit: { title: 'With your own word', code: '<TaskProgress title="Gửi hóa đơn" done={4} total={6} unit="hóa đơn" />' },
  },
} satisfies ComponentDoc
