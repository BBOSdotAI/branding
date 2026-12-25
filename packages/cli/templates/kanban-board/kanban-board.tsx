'use client'

import { Button, Dialog, DialogClose, Input, KanbanBoard, Logo, Select, TaskCard, TopBar } from '@88os/core'
import { type FormEvent, useId, useState } from 'react'
import './kanban-board.css'

const english = {
  breadcrumb: 'Breadcrumb',
  crumb: 'Board',
  title: 'Sprint board',
  period: '14 – 27 Dec · Example data',
  create: 'Create task',
  taskTitle: 'Task title',
  priority: 'Priority',
  cancel: 'Cancel',
  p0: 'P0 Critical',
  p1: 'P1 High',
  p2: 'P2 Normal',
  p3: 'P3 Low',
  todo: 'To Do',
  progress: 'In Progress',
  review: 'In Review',
  done: 'Completed',
  blocked: 'Blocked',
  telegram: 'Telegram task UX',
  report: 'Weekly report template',
  archive: 'Archive old projects',
  sync: 'MCP Sync Server',
  history: 'Agent run history',
  erd: 'Database ERD',
  contracts: 'Review API contracts',
  prd: 'Product PRD',
  commands: 'Telegram bot commands',
  tokens: 'Gateway access tokens',
  dueToday: 'Due today',
  due20: 'Due 20 Dec',
  due23: 'Due 23 Dec',
  due24: 'Due 24 Dec',
  due25: 'Due 25 Dec',
  due26: 'Due 26 Dec',
  due27: 'Due 27 Dec',
  done17: 'Done 17 Dec',
  done18: 'Done 18 Dec',
  overdue: 'Overdue 2 days',
}

export type KanbanBoardText = typeof english

// Example data: replace it with your own.
const columns = [
  { status: 'todo', tasks: [['042', 'p1', 'telegram', 'due24'], ['044', 'p2', 'report', 'due26'], ['045', 'p3', 'archive', 'due27']] },
  { status: 'progress', tasks: [['031', 'p0', 'sync', 'dueToday'], ['038', 'p2', 'history', 'due25']] },
  { status: 'review', tasks: [['027', 'p1', 'erd', 'due20', 'overdue'], ['033', 'p1', 'contracts', 'due23']] },
  { status: 'done', tasks: [['018', 'p2', 'prd', 'done18'], ['024', 'p2', 'commands', 'done17']] },
  { status: 'blocked', tasks: [['036', 'p1', 'tokens', 'due23']] },
] as const

export default function SprintBoard({ text = english }: { text?: KanbanBoardText }) {
  const [creating, setCreating] = useState(false)
  const createForm = useId()

  function create(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    // This only closes the dialog: send new FormData(event.currentTarget) to your API here.
    setCreating(false)
  }

  return (
    <>
      <TopBar
        brand={{ label: <Logo />, href: '#home' }}
        crumbs={[{ label: 'Task OS', href: '#task-os' }, { label: text.crumb, href: '#board' }]}
        crumbsLabel={text.breadcrumb}
      >
        <Dialog
          open={creating}
          onOpenChange={setCreating}
          title={text.create}
          trigger={<Button className="board-action" variant="primary">{text.create}</Button>}
          actions={<>
            <Button type="submit" form={createForm} variant="primary">{text.create}</Button>
            <DialogClose render={<Button variant="ghost" />}>{text.cancel}</DialogClose>
          </>}
        >
          <form id={createForm} className="board-form" onSubmit={create}>
            <Input label={text.taskTitle} name="title" required />
            <Select label={text.priority} name="priority" defaultValue="p2">
              {(['p0', 'p1', 'p2', 'p3'] as const).map((priority) => <option key={priority} value={priority}>{text[priority]}</option>)}
            </Select>
          </form>
        </Dialog>
      </TopBar>

      <main className="board-page">
        <div className="board-head">
          <h1>{text.title}</h1>
          <p className="board-eyebrow">{text.period}</p>
        </div>
        <KanbanBoard
          label={text.title}
          columns={columns.map(({ status, tasks }) => ({
            status,
            statusLabel: text[status],
            cards: tasks.map(([number, priority, title, due, overdue]) => (
              <TaskCard key={number} taskId={`TASK-${number}`} priority={priority} priorityLabel={text[priority]} owner="@member" due={text[due]} overdue={overdue && text[overdue]}>
                <a href={`#task-${number}`}>{text[title]}</a>
              </TaskCard>
            )),
          }))}
        />
      </main>
    </>
  )
}
