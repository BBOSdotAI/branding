import type { ComponentDoc } from '../doc-types.ts'

export const doc = {
  name: 'KanbanBoard',
  kind: 'component',
  group: 'data',
  status: 'stable',
  delivery: 'package',
  description: 'One column for each status, with its count. The board scrolls sideways, not the page.',
  whenToUse: ['For the tasks of a team, when people ask where each one stands.'],
  whenNotToUse: ['To compare tasks by owner, date or priority: use a Table.', 'For the steps of one run: use a RunTimeline.'],
  related: ['component/task-card', 'screen/kanban-board', 'component/badge', 'primitive/table'],
  props: {
    label: { type: 'string', description: 'Names the board for screen readers, so it is required.' },
    columns: { type: '{ status, statusLabel?, cards }[]', description: 'The columns in order, one per status. Give each card a key. statusLabel is your own word for the status.' },
  },
  guidelines: {
    do: {
      all: 'Give a column for every status in use, Blocked included.',
      cards: 'Use TaskCard without status: the column header shows it.',
    },
    dont: { particles: 'Do not put particles behind a board.' },
  },
  a11y: {
    keyboard: 'The board can be focused, and the arrow keys scroll it.',
    headings: 'Each column starts with a heading that names its status.',
    move: 'The board has no drag and drop. To move a card, give the person a button or a menu.',
  },
  examples: {
    sprint: {
      title: 'Sprint board',
      code: '<KanbanBoard label="Sprint board" columns={[{ status: \'todo\', cards: [<TaskCard key="42" taskId="TASK-042" priority="p1" due="Due 24 Dec" owner="@member"><a href="#task-042">Telegram task UX</a></TaskCard>] }, { status: \'done\', cards: [] }]} />',
    },
  },
} satisfies ComponentDoc
