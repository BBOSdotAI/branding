import type { ComponentDoc } from '../doc-types.ts'

export const doc = {
  name: 'AgentNode',
  kind: 'component',
  group: 'fabric',
  status: 'stable',
  delivery: 'package',
  description: 'An agent or a step as a box: a name, a second line and a dot for its state.',
  whenToUse: ['Beside other steps in a diagram, or alone where one line says enough.'],
  whenNotToUse: ['In a list of agents that open a page: use an AgentCard.', 'For a trigger, a few agents and a result: Workflow draws the boxes and the lines.'],
  related: ['component/workflow', 'component/agent-card'],
  props: {
    name: { type: 'ReactNode', description: 'The agent or the step.' },
    state: { type: "'idle' | 'queued' | 'running' | 'waiting' | 'approval' | 'done' | 'failed' | 'cancelled' | 'offline'", description: 'Adds the dot and says the state in words. Only running pulses and has a border in the accent colour.' },
    stateLabel: { type: 'string', description: 'Your own word for the state, when the project has its own language.' },
    detail: { type: 'ReactNode', description: 'On the second line, before the state, such as "Telegram".' },
    icon: { type: 'ReactNode', description: 'An svg with its own size, 20px as a rule.' },
  },
  guidelines: {
    do: { real: 'Show the state the agent is really in.' },
    dont: { task: 'Do not use it for a task: a task has a status, shown with StatusBadge.' },
  },
  a11y: {
    color: 'The state is always in words, so colour is never the only signal.',
    icon: 'Give the icon aria-hidden: the name already says what it is.',
  },
  examples: {
    states: {
      title: 'States',
      code: '<div><AgentNode name="Research Agent" state="running" /> <AgentNode name="Review Agent" state="done" /></div>',
    },
    step: {
      title: 'A step without a state',
      code: '<AgentNode name="Trigger" detail="New lead" />',
    },
  },
  playground: { code: '<AgentNode name="Research Agent" state="running" />', props: ['state'] },
} satisfies ComponentDoc
