// The /cards page of the consumer app: the card and state examples of the old kit.
const svg = (names) => `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" ${names} style={{ flex: 'none', boxSizing: 'border-box', maxWidth: '100%' }} aria-hidden="true"><path d="M12 9v4" /></svg>`
const ICON = svg('strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"')
const OLD_ICON = '<svg class="os-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 9v4" /></svg>'

const ABOUT = 'One place to give commands. The agents run in the cloud behind it.'
const FIRST = 'Create the first task, or send one to the Telegram bot.'
const LOST = 'Could not reach the server. Your data is safe.'

const oldState = (name, role, title, text, button, kind = '') =>
  `<div class="os-empty" data-case="${name}"${role}>${OLD_ICON}<h3>${title}</h3><p>${text}</p><button class="os-btn${kind}" type="button">${button}</button></div>`
const bar = (width) => `<div class="os-skeleton" style="width: ${width}"></div>`

const KPIS = [['Open tasks', '128', '+8 vs last week'], ['In review', '21', '+3 vs last week'], ['Completion', '78%', '+12% vs last week'], ['Blocked', '6', '−2 vs last week']]
const TASKS = [
  { id: 'TASK-031', priority: 'p0', label: 'P0 Critical', title: 'MCP Sync Server', owner: '@member', due: 'Due today 14:00', status: ['progress', 'In Progress'] },
  { id: 'TASK-029', priority: 'p2', label: 'P2 Normal', title: 'Billing export', due: 'Due 22 Dec', overdue: 'Overdue 2 days' },
]

const STATUSES = [['backlog', 'Backlog'], ['todo', 'To Do'], ['progress', 'In Progress'], ['review', 'In Review'], ['done', 'Completed'], ['blocked', 'Blocked']]
const PRIORITIES = [['p0', 'P0 Critical'], ['p1', 'P1 High'], ['p2', 'P2 Normal'], ['p3', 'P3 Low']]
const OLD_TAGS = [
  ...STATUSES.map(([status, label]) => `<span class="os-badge" data-status="${status}">${label}</span>`),
  ...PRIORITIES.map(([priority, label]) => `<span class="os-priority" data-priority="${priority}">${label}</span>`),
].join('')
const TAGS = [...STATUSES.map(([status]) => `<StatusBadge status="${status}" />`), ...PRIORITIES.map(([priority]) => `<PriorityTag priority="${priority}" />`)].join('')

const oldKpi = ([label, value, change]) => `<article class="os-card" data-case="kpi"><p class="os-eyebrow">${label}</p><p class="os-kpi-value">${value}</p><p class="os-muted os-text-ui">${change}</p></article>`
const oldTask = ({ id, priority, label, title, owner, due, status, overdue }) =>
  `<article class="os-card os-task" data-case="task"><div class="os-row os-row-between"><span class="os-mono">${id}</span><span class="os-priority" data-priority="${priority}">${label}</span></div><h3><a href="/forms">${title}</a></h3><p class="os-muted os-text-ui">${owner ? `${owner} · ` : ''}${due}</p>${overdue ? `<span class="os-overdue">${overdue}</span>` : ''}${status ? `<span class="os-badge" data-status="${status[0]}">${status[1]}</span>` : ''}</article>`

const kpi = ([label, value, change]) => `<KpiTile data-case="kpi" label="${label}" value="${value}" change="${change}" />`
const task = ({ id, priority, title, owner, due, status, overdue }) =>
  `<TaskCard data-case="task" taskId="${id}" priority="${priority}" due="${due}"${owner ? ` owner="${owner}"` : ''}${status ? ` status="${status[0]}"` : ''}${overdue ? ` overdue="${overdue}"` : ''}><Link href="/forms">${title}</Link></TaskCard>`

/** The markup of kit/components/cards.html and states.html. */
export const OLD_CARDS = [
  `<article class="os-card" data-case="content"><h3>AgentOS</h3><p class="os-muted os-text-ui">${ABOUT}</p><div class="os-row"><a class="os-btn" href="/forms">View details</a></div></article>`,
  oldState('empty', '', 'No tasks yet', FIRST, 'Create task', ' os-btn-primary'),
  oldState('error', ' role="alert"', 'Tasks did not load', LOST, 'Try again'),
  `<div class="os-card" data-case="loading" role="status"><span class="os-visually-hidden">Loading tasks</span>${bar('30%')}${bar('70%')}${bar('50%')}</div>`,
  ...KPIS.map(oldKpi),
  ...TASKS.map(oldTask),
  `<div data-case="tags">${OLD_TAGS}</div>`,
].join('')

// A Server Component, also the link of the router inside ButtonLink.
export const CARDS_PAGE = `import { Button, ButtonLink, Card, EmptyState, KpiTile, PriorityTag, Skeleton, StatusBadge, TaskCard } from '@88os/core'
import Link from 'next/link'
const icon = ${ICON}
export default function Page() {
  return <main>
      <Card data-case="content" title="AgentOS" description="${ABOUT}" actions={<ButtonLink render={<Link href="/forms" />}>View details</ButtonLink>} />
      <EmptyState data-case="empty" icon={icon} title="No tasks yet" action={<Button variant="primary">Create task</Button>}>${FIRST}</EmptyState>
      <EmptyState data-case="error" role="alert" icon={icon} title="Tasks did not load" action={<Button>Try again</Button>}>${LOST}</EmptyState>
      <Card data-case="loading"><Skeleton label="Loading tasks" /></Card>
      ${[...KPIS.map(kpi), ...TASKS.map(task)].join('\n      ')}
      <div data-case="tags">${TAGS}</div>
  </main>
}`

// An element made on the server, passed through a client component after a long prop: it arrives as a lazy node.
export const PASSED_FILES = {
  'app/passed/page.tsx': `import Link from 'next/link'
import { Panel } from './panel'
export const dynamic = 'force-dynamic'
export default function Page() { return <Panel notes={'Note. '.repeat(700)} link={<Link href="/forms" />} title={<Link href="/forms">Passed task</Link>} agent={<Link href="/forms">Passed agent</Link>} /> }`,
  'app/passed/panel.tsx': `'use client'
import { AgentCard, ButtonLink, TaskCard } from '@88os/core'
import type { ReactElement } from 'react'
export function Panel({ notes, link, title, agent }: { notes: string; link: ReactElement; title: ReactElement; agent: ReactElement }) { return <main><p>{notes}</p><ButtonLink render={link}>Open task</ButtonLink><TaskCard taskId="TASK-031" priority="p0" due="Today">{title}</TaskCard><TaskCard taskId="TASK-029" priority="p1" due="Today"><button type="button" style={{ background: 'none' }}>Open panel</button></TaskCard><AgentCard name={agent} agentRole="task" state="idle" /></main> }`,
}
