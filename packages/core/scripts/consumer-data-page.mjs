// The /data page of the consumer app: the table, the dense list, the board and the charts.
const LONG = 'Customer onboarding and renewal pipeline for the sales team'

const ROWS = [['TASK-031', 'MCP Sync Server', 'progress', 'p0', '12.5'], ['TASK-027', 'Database ERD', 'review', 'p1', '6.0'], ['TASK-018', LONG, 'done', 'p2', '9.0']]
const COLUMNS = [['id', 'ID', 'mono: true'], ['title', 'Title', 'wrap: true'], ['status', 'Status'], ['priority', 'Priority'], ['hours', 'Hours', 'numeric: true']]
const LIST = [['TASK-042', 'Telegram task UX', 'todo'], ['TASK-031', 'MCP Sync Server', 'progress'], ['TASK-027', LONG, 'review']]
const APPROVALS = [['r14', 'Delete 340 old leads', 'Cleanup Agent · Expires 23 Dec 18:00'], ['r12', 'Publish 12 posts to the company page', 'Publish Agent · Expires 24 Dec 17:00'], ['r15', 'Send 80 renewal emails', 'Sales Agent · Expires 26 Dec 09:00']]
// status, then the cards: id, priority, title, due
const BOARD = [
  ['todo', [['TASK-042', 'p1', 'Telegram task UX', 'Due 24 Dec'], ['TASK-044', 'p2', 'Weekly report template', 'Due 26 Dec']]],
  ['progress', [['TASK-031', 'p0', 'MCP Sync Server', 'Due today']]],
  ['review', [['TASK-027', 'p1', 'Database ERD', 'Due 20 Dec']]],
  ['done', [['TASK-018', 'p2', 'Product PRD', 'Done 18 Dec']]],
  ['blocked', []],
]

const WEEK = [['Mon', 8], ['Tue', 11], ['Wed', 10], ['Thu', 14], ['Fri', 13], ['Sat', 6], ['Sun', 17]]

const columns = COLUMNS.map(([key, header, kind]) => `{ key: '${key}', header: '${header}'${kind ? `, ${kind}` : ''} }`).join(', ')
const rows = ROWS.map(([id, title, status, priority, hours]) => `{ id: '${id}', cells: { id: '${id}', title: '${title}', status: <StatusBadge status="${status}" />, priority: <PriorityTag priority="${priority}" />, hours: '${hours}' } }`).join(', ')
const list = LIST.map(([id, title, status]) => `{ href: '#${id}', lead: '${id}', title: '${title}', badge: <StatusBadge status="${status}" /> }`).join(', ')
const approvals = APPROVALS.map(([id, title, note]) => `{ href: '#${id}', title: '${title}', note: '${note}', current: ${id === 'r12'} }`).join(', ')
const week = WEEK.map(([label, value]) => `{ label: '${label}', value: ${value} }`).join(', ')
const board = BOARD.map(([status, cards]) => `{ status: '${status}', cards: [${cards.map(([id, priority, title, due]) =>
  `<TaskCard key="${id}" taskId="${id}" priority="${priority}" due="${due}" owner="@member"><Link href="/cards">${title}</Link></TaskCard>`).join(', ')}] }`).join(', ')

// A Server Component, also the links of the router.
export const DATA_FILES = {
  'app/data/page.tsx': `import { Button, DenseList, KanbanBoard, LineChart, PageHeader, PriorityTag, StatusBadge, Table, TaskCard } from '@88os/core'
import Link from 'next/link'
export default function Page() {
  return <main><div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 16 }}>
      <Table data-case="table" label="Tasks" columns={[${columns}]} rows={[${rows}]} />
      <DenseList data-case="list" items={[${list}]} />
      <DenseList data-case="approvals" items={[${approvals}]} />
      <KanbanBoard data-case="board" label="Sprint board" columns={[${board}]} />
      <DenseList data-case="router" aria-label="Pages" items={[{ href: '/forms', title: 'Forms', render: <Link href="/forms" /> }]} />
      <Table data-case="empty" label="Nothing yet" columns={[${columns}]} rows={[]} />
      <Table data-case="empty-wide" label="Nothing found" columns={[{ key: 'a', header: 'Member of the workspace' }, { key: 'b', header: 'Email address' }, { key: 'c', header: 'Last active' }, { key: 'd', header: 'Open tasks' }]} rows={[]}
        empty={<span>No member of the workspace has this role. <Button>Show all roles</Button></span>} />
      <LineChart data-case="chart" title="Task throughput / Example data" summary="17 completed on Sunday" label="Completed tasks per day, from 8 on Monday to 17 on Sunday" labelHeader="Day" valueHeader="Completed" points={[${week}]} />
      <LineChart data-case="month" title="A month" label="Tasks per day in December" points={Array.from({ length: 30 }, (_, day) => ({ label: \`Dec \${day + 1}\`, value: day % 7 === 3 ? null : (day * 37) % 90 }))} />
      <LineChart data-case="nothing" title="Nothing yet" label="No tasks yet" points={[]} />
      <Table data-case="pinned" label="Pinned" pinFirst columns={[{ key: 'name', header: 'Name' }, { key: 'first', header: 'First' }, { key: 'note', header: 'Note' }, { key: 'last', header: 'Last' }]}
        rows={[{ id: 'a', cells: { name: '${LONG}', first: <a href="#one">Open the first</a>, note: '${LONG}', last: <a href="#two">Open the last</a> } }]} />
      <PageHeader data-case="header" title="Tasks" note="Example data" filters={<a href="#mine">Mine</a>}><a href="#new">New task</a></PageHeader>
  </div></main>
}`,
}
