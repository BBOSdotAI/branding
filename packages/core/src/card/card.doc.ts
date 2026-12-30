import type { ComponentDoc } from '../doc-types.ts'

export const doc = {
  name: 'Card',
  kind: 'primitive',
  group: 'cards',
  status: 'stable',
  delivery: 'package',
  description: 'A block of content on its own surface: heading, description, content and actions.',
  related: ['primitive/kpi-tile', 'component/task-card', 'component/agent-card'],
  props: {
    title: { type: 'ReactNode', description: 'The heading of the card.' },
    titleAs: { type: "'h2' | 'h3'", default: "'h3'", description: 'The level of the heading. The look stays the same.' },
    status: { type: 'ReactNode', description: 'Above the title, such as an AgentStatus.' },
    description: { type: 'ReactNode', description: 'A short muted text under the heading.' },
    actions: { type: 'ReactNode', description: 'The row of buttons and links at the bottom.' },
    as: { type: "'article' | 'div' | 'section'", default: "'article'", description: 'The element of the card.' },
  },
  guidelines: {
    do: {
      oneThing: 'Put one thing in a card, with one action that stands out at most.',
      level: 'Set titleAs so that the headings of the page follow one another.',
    },
    dont: {
      nest: 'Do not put a card inside a card.',
      red: 'Do not fill a whole card with red: colour a label, a thin border or an icon.',
    },
  },
  a11y: {
    article: 'The card is an article. With as="div" it has no role of its own.',
  },
  examples: {
    content: { title: 'Content card', code: '<Card title="AgentOS" description="One place to give commands. The agents run in the cloud behind it." actions={<ButtonLink href="#agentos">View details</ButtonLink>} />' },
  },
} satisfies ComponentDoc
