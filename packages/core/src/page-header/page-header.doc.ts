import type { ComponentDoc } from '../doc-types.ts'

export const doc = {
  name: 'PageHeader',
  kind: 'component',
  group: 'navigation',
  status: 'stable',
  delivery: 'package',
  description: 'Opens the content of a page: its title, a small note or the actions, and a row of filters.',
  related: ['component/top-bar', 'component/section-title'],
  props: {
    title: { type: 'ReactNode', description: 'The h1 of the page.' },
    titleAs: { type: "'h1' | 'h2'", default: "'h1'", description: 'h2 where the page already has its h1, as around a sample. The look stays the same.' },
    note: { type: 'ReactNode', description: 'A small line beside the title: a period, a count, "Example data".' },
    filters: { type: 'ReactNode', description: 'A row under the title, for what narrows the content below.' },
  },
  guidelines: {
    do: { first: 'Put it first inside main, under the TopBar. Children are the actions of the page, at the far end of the title.' },
    dont: { twice: 'Do not put two on a page: each holds an h1. A part of the page gets an h2 of its own.' },
  },
  a11y: {
    heading: 'The title is the h1 of the page. The header inside main is not a landmark.',
    narrow: 'On a narrow screen the note, the actions and the filters move to lines of their own.',
  },
  examples: {
    note: { title: 'With a note', code: '<PageHeader title="Run history" note="Example data" />' },
    actions: {
      title: 'With an action and a filter',
      code: '<PageHeader title="Tasks" filters={<Select label="Status" defaultValue="all"><option value="all">All statuses</option></Select>}><Button variant="primary">Create task</Button></PageHeader>',
    },
  },
  // The docs page has its own h1.
  previews: {
    note: '<PageHeader titleAs="h2" title="Run history" note="Example data" />',
    actions: '<PageHeader titleAs="h2" title="Tasks" filters={<Select label="Status" defaultValue="all"><option value="all">All statuses</option></Select>}><Button variant="primary">Create task</Button></PageHeader>',
  },
} satisfies ComponentDoc
