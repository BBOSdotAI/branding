import type { ComponentDoc } from '../doc-types.ts'

export const doc = {
  name: 'DenseList',
  kind: 'component',
  group: 'data',
  status: 'stable',
  delivery: 'package',
  description: 'A list of items to open. Faster than a table on a phone.',
  related: ['primitive/table', 'component/kanban-board'],
  props: {
    items: { type: '{ href, title, lead?, note?, badge?, current?, render? }[]', description: 'One link per row; each href is used once. lead is an id or a code, note a second line, badge what stands at the end, current marks the row that is open beside the list, render takes the link of a router.' },
  },
  guidelines: {
    do: { name: 'Name the list with aria-label, or put a heading above it.' },
    dont: { actions: 'Do not put a button in badge: the whole row is one link.' },
  },
  a11y: {
    keyboard: 'Each row is one tab stop, and the focus ring is around the row.',
    touch: 'A row is at least --os-touch (44px) high.',
  },
  examples: {
    tasks: {
      title: 'Tasks',
      code: '<DenseList aria-label="Tasks" items={[{ href: \'#task-042\', lead: \'TASK-042\', title: \'Telegram task UX\', badge: <StatusBadge status="todo" /> }, { href: \'#task-031\', lead: \'TASK-031\', title: \'MCP Sync Server\', badge: <StatusBadge status="progress" /> }]} />',
    },
    approvals: {
      title: 'A second line and a selected row',
      code: '<DenseList aria-label="Waiting for approval" items={[{ href: \'#r12\', title: \'Publish 12 posts to the company page\', note: \'Publish Agent · Expires 24 Dec 17:00\', current: true }, { href: \'#r15\', title: \'Send 80 renewal emails\', note: \'Sales Agent · Expires 26 Dec 09:00\' }]} />',
    },
  },
} satisfies ComponentDoc
