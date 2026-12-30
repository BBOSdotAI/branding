import type { ComponentDoc } from '../doc-types.ts'

export const doc = {
  name: 'Workflow',
  kind: 'component',
  group: 'fabric',
  status: 'stable',
  delivery: 'package',
  description: 'One trigger, a few agents that work at the same time, one result, joined by lines. In a narrow place it stacks.',
  keywords: 'diagram, graph, pipeline',
  whenToUse: ['To explain at a glance what starts a run, which agents work and what comes out.'],
  whenNotToUse: ['For what happened in one run, and when: use a RunTimeline.', 'For several stages: use a diagram tool.'],
  related: ['component/agent-node', 'screen/landing-hero', 'component/run-timeline'],
  props: {
    label: { type: 'string', description: 'Names the diagram for screen readers, so it is required.' },
    start: { type: '{ name, state?, stateLabel?, detail?, icon? }', description: 'What sets the flow off. The same props as AgentNode.' },
    agents: { type: 'WorkflowNode[]', description: 'The agents side by side. The line to a running one shows moving dots.' },
    end: { type: 'WorkflowNode', description: 'What comes out.' },
  },
  guidelines: {
    do: { short: 'Keep names short, so that the diagram stays readable.' },
    dont: { graph: 'It has one shape. For several stages or free wiring, use a diagram tool, not several of these side by side.' },
  },
  a11y: {
    order: 'A screen reader reads the start, the agents as a list, then the result; the lines are skipped.',
    motion: 'The dots and the pulse stop when the person asks for reduced motion.',
  },
  examples: {
    leads: {
      title: 'Lead intake',
      code: '<Workflow label="Lead intake" start={{ name: \'Trigger\', detail: \'New lead\' }} agents={[{ name: \'Research Agent\', state: \'done\' }, { name: \'Content Agent\', state: \'running\' }, { name: \'Publish Agent\', state: \'idle\' }]} end={{ name: \'Report\', detail: \'Telegram\' }} />',
    },
  },
} satisfies ComponentDoc
