// The /data page of the consumer app: the table, dense list and kanban examples of the old kit.
const LONG = 'Customer onboarding and renewal pipeline for the sales team'
const STATUS = { todo: 'To Do', progress: 'In Progress', review: 'In Review', done: 'Completed', blocked: 'Blocked' }
const PRIORITY = { p0: 'P0 Critical', p1: 'P1 High', p2: 'P2 Normal' }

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

const badge = (status) => `<span class="os-badge" data-status="${status}">${STATUS[status]}</span>`
const cell = (tag, column, text) => {
  const kind = column[0] === 'hours' ? ' class="os-number"' : column[0] === 'title' && tag === 'td' ? ' class="os-table-title"' : column[0] === 'id' && tag === 'td' ? ' class="os-mono"' : ''
  return `<${tag}${tag === 'th' ? ' scope="col"' : ''}${kind}>${text}</${tag}>`
}
const oldTable = `<div class="os-table-scroll" role="region" aria-label="Tasks" tabindex="0" data-case="table"><table class="os-table">
  <thead><tr>${COLUMNS.map((column) => cell('th', column, column[1])).join('')}</tr></thead>
  <tbody>${ROWS.map(([id, title, status, priority, hours]) => `<tr>${[id, title, badge(status), `<span class="os-priority" data-priority="${priority}">${PRIORITY[priority]}</span>`, hours].map((text, index) => cell('td', COLUMNS[index], text)).join('')}</tr>`).join('')}</tbody></table></div>`
const oldList = `<ul class="os-list" data-case="list">${LIST.map(([id, title, status]) => `<li><a href="#${id}"><span class="os-mono">${id}</span><span class="os-list-title">${title}</span>${badge(status)}</a></li>`).join('')}</ul>`
// With the three rules that kit/templates/agent-approval.html adds.
const oldApprovals = `<style>[data-case="approvals"] [aria-current] { background: var(--os-surface-raised); } [data-case="approvals"] .os-list-title { padding-block: var(--os-space-2); white-space: normal; } [data-case="approvals"] .os-muted { display: block; }</style>
  <ul class="os-list" data-case="approvals">${APPROVALS.map(([id, title, note]) => `<li><a href="#${id}"${id === 'r12' ? ' aria-current="true"' : ''}><span class="os-list-title">${title} <span class="os-muted">${note}</span></span></a></li>`).join('')}</ul>`
const oldBoard = `<div class="os-board" role="region" aria-label="Sprint board" tabindex="0" data-case="board">${BOARD.map(([status, cards]) => `<section class="os-board-column"><header><h2 class="os-badge" data-status="${status}">${STATUS[status]}</h2><span class="os-mono">${cards.length}</span></header>${cards.map(([id, priority, title, due]) =>
  `<article class="os-card os-task"><div class="os-row os-row-between"><span class="os-mono">${id}</span><span class="os-priority" data-priority="${priority}">${PRIORITY[priority]}</span></div><h3><a href="/cards">${title}</a></h3><p class="os-muted os-text-ui">@member · ${due}</p></article>`).join('')}</section>`).join('')}</div>`

export const OLD_DATA = `<div class="os-stack">${oldTable}${oldList}${oldApprovals}${oldBoard}</div>`

const columns = COLUMNS.map(([key, header, kind]) => `{ key: '${key}', header: '${header}'${kind ? `, ${kind}` : ''} }`).join(', ')
const rows = ROWS.map(([id, title, status, priority, hours]) => `{ id: '${id}', cells: { id: '${id}', title: '${title}', status: <StatusBadge status="${status}" />, priority: <PriorityTag priority="${priority}" />, hours: '${hours}' } }`).join(', ')
const list = LIST.map(([id, title, status]) => `{ href: '#${id}', lead: '${id}', title: '${title}', badge: <StatusBadge status="${status}" /> }`).join(', ')
const approvals = APPROVALS.map(([id, title, note]) => `{ href: '#${id}', title: '${title}', note: '${note}', current: ${id === 'r12'} }`).join(', ')
const board = BOARD.map(([status, cards]) => `{ status: '${status}', cards: [${cards.map(([id, priority, title, due]) =>
  `<TaskCard key="${id}" taskId="${id}" priority="${priority}" due="${due}" owner="@member"><Link href="/cards">${title}</Link></TaskCard>`).join(', ')}] }`).join(', ')

// A Server Component, also the links of the router. The pages stack as the old .os-stack did.
export const DATA_FILES = {
  'app/data/page.tsx': `import { DenseList, KanbanBoard, PriorityTag, StatusBadge, Table, TaskCard } from '@88os/core'
import Link from 'next/link'
export default function Page() {
  return <main><div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 16 }}>
      <Table data-case="table" label="Tasks" columns={[${columns}]} rows={[${rows}]} />
      <DenseList data-case="list" items={[${list}]} />
      <DenseList data-case="approvals" items={[${approvals}]} />
      <KanbanBoard data-case="board" label="Sprint board" columns={[${board}]} />
      <DenseList data-case="router" aria-label="Pages" items={[{ href: '/forms', title: 'Forms', render: <Link href="/forms" /> }]} />
      <Table data-case="empty" label="Nothing yet" columns={[${columns}]} rows={[]} />
  </div></main>
}`,
}
