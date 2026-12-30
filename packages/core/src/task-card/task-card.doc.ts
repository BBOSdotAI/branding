import type { ComponentDoc } from '../doc-types.ts'

export const doc = {
  name: 'TaskCard',
  kind: 'component',
  group: 'cards',
  status: 'stable',
  delivery: 'package',
  description: 'One task: ID, title, owner, priority, due date and status. The child is the title as a link, and it covers the card.',
  whenToUse: ['In a column of a KanbanBoard, or in a short list of tasks.'],
  whenNotToUse: ['For a long list that people sort and compare: use a Table.', 'For a step that an agent took: use a RunTimeline.'],
  related: ['component/kanban-board', 'component/badge', 'component/priority-tag'],
  props: {
    taskId: { type: 'string', description: 'The ID people say when they talk about the task.' },
    priority: { type: "'p0' | 'p1' | 'p2' | 'p3'", description: 'Shown as a PriorityTag.' },
    due: { type: 'string', description: 'When it is due, or when it was done, in words.' },
    overdue: { type: 'string', description: 'How late it is, such as "Overdue 2 days".' },
    owner: { type: 'string', description: 'Who has it. Leave out only in a list of one person\'s own tasks.' },
    status: { type: "'backlog' | 'todo' | 'progress' | 'review' | 'done' | 'blocked'", description: 'Shown as a StatusBadge. Leave out only on a board, where the column header says it.' },
    priorityLabel: { type: 'string', description: 'Your own words for the priority.' },
    statusLabel: { type: 'string', description: 'Your own words for the status.' },
    titleAs: { type: "'h2' | 'h3'", default: "'h3'", description: 'The level of the heading. The look stays the same.' },
  },
  guidelines: {
    do: { link: 'Give one link as the child, such as <Link href="/tasks/31">. It takes a press anywhere on the card. A link component of your own must pass className to its <a>.' },
    dont: { controls: 'Do not put a button or another link in the card: the title link lies over it.' },
  },
  a11y: {
    link: 'The card is one tab stop. The link is named by the title, and the focus ring goes around the card.',
    select: 'The text under the link cannot be selected with the mouse.',
  },
  examples: {
    basic: { title: 'Task card', code: '<TaskCard taskId="TASK-031" priority="p0" due="Due today 14:00" owner="@member" status="progress"><a href="#task-031">MCP Sync Server</a></TaskCard>' },
    late: { title: 'Overdue, on a board', code: '<TaskCard taskId="TASK-029" priority="p1" due="Due 22 Dec" owner="@member" overdue="Overdue 2 days"><a href="#task-029">Billing export</a></TaskCard>' },
  },
  playground: { code: '<TaskCard taskId="TASK-031" priority="p0" due="Due today 14:00" owner="@member" status="progress"><a href="#task-031">MCP Sync Server</a></TaskCard>', props: ['priority', 'status'] },
} satisfies ComponentDoc
