import type { ComponentDoc } from '../doc-types.ts'

export const doc = {
  name: 'EmptyState',
  kind: 'primitive',
  group: 'feedback',
  status: 'stable',
  delivery: 'package',
  description: 'Stands where the content would be: nothing there yet, or it did not load.',
  keywords: 'no data, blank, error',
  related: ['primitive/skeleton', 'screen/run-history'],
  props: {
    title: { type: 'ReactNode', description: 'What happened, in a few words.' },
    titleAs: { type: "'h2' | 'h3'", default: "'h3'", description: 'The level of the heading: h2 when it stands right under the h1 of the page. The look stays the same.' },
    icon: { type: 'ReactNode', description: 'An svg with its own size, 24px as a rule. Hide it from screen readers with aria-hidden.' },
    action: { type: 'ReactNode', description: 'What the person can do next.' },
  },
  guidelines: {
    do: {
      next: 'For an empty list, say why it is empty and what to do next.',
      error: 'For an error, say what happened and whether data was lost, and offer a button to try again.',
    },
    dont: {
      loading: 'Do not show it while the data is on its way: use Skeleton.',
    },
  },
  a11y: {
    alert: 'Pass role="alert" for an error, so that it is read when it appears.',
  },
  examples: {
    empty: { title: 'Empty', code: '<EmptyState title="No tasks yet" action={<Button variant="primary">Create task</Button>}>Create the first task, or send one to the Telegram bot.</EmptyState>' },
    error: { title: 'Error', code: '<EmptyState role="alert" title="Tasks did not load" action={<Button>Try again</Button>}>Could not reach the server. Your data is safe.</EmptyState>' },
  },
} satisfies ComponentDoc
