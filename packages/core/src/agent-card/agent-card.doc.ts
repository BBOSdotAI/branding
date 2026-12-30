import type { ComponentDoc } from '../doc-types.ts'

export const doc = {
  name: 'AgentCard',
  kind: 'component',
  group: 'cards',
  status: 'stable',
  delivery: 'package',
  description: 'An agent in a list: its name, role and state. The number of sides of the shape is the role.',
  whenToUse: ['In a list of agents, where each one opens its own page.'],
  whenNotToUse: ['For one step of a run: use a RunTimeline.', 'Inside a diagram: use an AgentNode.'],
  related: ['component/agent-node', 'component/agent-status', 'component/cloud-computer-card', 'component/run-timeline'],
  props: {
    name: { type: 'ReactNode', description: 'A link, which then covers the card, or plain text when there is no page to open.' },
    agentRole: { type: "'atomic' | 'task' | 'specialist' | 'workflow' | 'orchestrator'", description: 'Draws the shape and sets the English label.' },
    state: { type: "'idle' | 'queued' | 'running' | 'waiting' | 'approval' | 'done' | 'failed' | 'cancelled' | 'offline'", description: 'Shown as an AgentStatus.' },
    roleLabel: { type: 'string', description: 'Your own words for the role.' },
    stateLabel: { type: 'string', description: 'Your own words for the state.' },
    titleAs: { type: "'h2' | 'h3'", default: "'h3'", description: 'The level of the heading. The look stays the same.' },
  },
  guidelines: {
    do: { link: 'Pass a link such as <Link href="/agents/7">. A link component of your own must pass className to its <a>.' },
    dont: { controls: 'Do not put a button or another link in a card whose name is a link: the link lies over it.' },
  },
  a11y: {
    link: 'With a link the card is one tab stop, and the focus ring goes around the card.',
    shape: 'The shape is hidden from screen readers: the role is written next to it.',
  },
  examples: {
    linked: { title: 'Agent with a page', code: '<AgentCard name={<a href="#agent-3">Research Agent</a>} agentRole="specialist" state="running" />' },
    plain: { title: 'Agent without a page', code: '<AgentCard name="Lookup Agent" agentRole="atomic" state="idle" />' },
  },
  playground: { code: '<AgentCard name="Research Agent" agentRole="specialist" state="running" />', props: ['agentRole', 'state'] },
} satisfies ComponentDoc
