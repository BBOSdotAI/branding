import type { ComponentDoc } from '../doc-types.ts'

export const doc = {
  name: 'Accordion',
  kind: 'primitive',
  group: 'data',
  status: 'experimental',
  delivery: 'package',
  description: 'Rows that open to show more, one at a time or several.',
  keywords: 'collapsible, disclosure, faq, expand',
  related: ['primitive/tabs', 'component/tool-call'],
  props: {
    items: { type: '{ id: string; title: string; content: ReactNode }[]', description: 'The rows. Each id is used once.' },
    multiple: { type: 'boolean', default: 'false', description: 'Lets more than one be open. Without it, opening one closes the other.' },
    defaultOpen: { type: 'string[]', description: 'The ids of those that are open from the start.' },
    titleAs: { type: "'h2' | 'h3' | 'h4'", default: "'h3'", description: 'The level of the titles, so that the headings of the page stay in order.' },
  },
  guidelines: {
    do: {
      optional: 'Use it for what only some readers need: questions, details, advanced settings.',
    },
    dont: {
      needed: 'Do not hide what everyone must read or fill in.',
      one: 'Do not use it for views of the same weight: use Tabs.',
    },
  },
  a11y: {
    headings: 'Every title is a button in a heading, and says if it is open.',
    find: 'The search of the browser finds words in a closed row and opens it, where the browser can.',
  },
  examples: {
    basic: { title: 'One at a time', code: '<Accordion defaultOpen={[\'who\']} items={[{ id: \'who\', title: \'Who can approve a task?\', content: \'Only the admin of the workspace.\' }, { id: \'cost\', title: \'What does a run cost?\', content: \'Each run shows its tokens and its cost when it ends.\' }, { id: \'stop\', title: \'Can I stop an agent?\', content: \'Yes, from the card of the agent. It keeps the work that is done.\' }]} />' },
    several: { title: 'Several open', code: '<Accordion multiple defaultOpen={[\'a\', \'b\']} items={[{ id: \'a\', title: \'Model\', content: \'The model that answers.\' }, { id: \'b\', title: \'Memory\', content: \'What the agent keeps between runs.\' }]} />' },
  },
} satisfies ComponentDoc
