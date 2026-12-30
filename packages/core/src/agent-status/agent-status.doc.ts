import type { ComponentDoc } from '../doc-types.ts'

export const doc = {
  name: 'AgentStatus',
  kind: 'component',
  group: 'badges',
  status: 'stable',
  delivery: 'package',
  description: 'What an agent or one of its runs is doing. It is not the status of a task.',
  related: ['component/badge', 'component/agent-card'],
  props: {
    state: { type: "'idle' | 'queued' | 'running' | 'waiting' | 'approval' | 'done' | 'failed' | 'cancelled' | 'offline'", description: 'Sets the colour of the dot and the English label. Only running pulses.' },
  },
  guidelines: {
    do: { real: 'Show the state the agent is really in.' },
    dont: { completed: 'A finished run is Done, never Completed: only an admin completes a task.' },
  },
  a11y: {
    color: 'The text says the state, so colour is never the only signal.',
    motion: 'The pulse stops when the person asks for reduced motion.',
  },
  examples: {
    all: { title: 'Agent states', code: '<><AgentStatus state="idle" /><AgentStatus state="running" /><AgentStatus state="approval" /><AgentStatus state="failed" /></>' },
    translated: { title: 'In another language', code: '<AgentStatus state="waiting">Đang chờ</AgentStatus>' },
  },
  playground: { code: '<AgentStatus state="running" />', props: ['state'] },
} satisfies ComponentDoc
