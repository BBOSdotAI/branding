'use client'

import { Button, Input, Pagination, Select, StatusBadge, type Status, Table } from '@88os/core'
import { useState } from 'react'

const TASKS: { id: string, title: string, status: Status, hours: number }[] = [
  { id: 'TASK-042', title: 'Telegram task UX', status: 'todo', hours: 6 },
  { id: 'TASK-041', title: 'Renewal emails', status: 'review', hours: 3.5 },
  { id: 'TASK-039', title: 'Invoice import', status: 'progress', hours: 14 },
  { id: 'TASK-036', title: 'Login with a passkey', status: 'done', hours: 9 },
  { id: 'TASK-031', title: 'MCP Sync Server', status: 'progress', hours: 12.5 },
  { id: 'TASK-027', title: 'March report', status: 'review', hours: 2 },
  { id: 'TASK-024', title: 'Backup of the CRM', status: 'blocked', hours: 4 },
  { id: 'TASK-019', title: 'Audit log', status: 'done', hours: 7.5 },
]
const COLUMNS = [
  { key: 'title', header: 'Title' },
  { key: 'id', header: 'ID', mono: true },
  { key: 'status', header: 'Status' },
  { key: 'hours', header: 'Hours', numeric: true },
]
const ON_A_PAGE = 5

export function TableDemo() {
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('all')
  const [order, setOrder] = useState('newest')
  const [page, setPage] = useState(1)

  const found = TASKS
    .filter((task) => (status === 'all' || task.status === status) && task.title.toLowerCase().includes(query.trim().toLowerCase()))
    .sort((a, b) => (order === 'hours' ? b.hours - a.hours : b.id.localeCompare(a.id)))
  const pages = Math.ceil(found.length / ON_A_PAGE)

  // Each of them makes another list, which starts at its first page.
  const narrow = (set: (value: string) => void) => (event: { target: { value: string } }) => {
    set(event.target.value)
    setPage(1)
  }
  function clear() {
    setQuery('')
    setStatus('all')
    setPage(1)
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 'var(--os-space-4)', width: '100%' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(160px, 100%), 1fr))', gap: 'var(--os-space-4)' }}>
        <Input label="Find a task" value={query} onChange={narrow(setQuery)} />
        <Select label="Status" value={status} onChange={narrow(setStatus)}>
          <option value="all">All statuses</option>
          <option value="todo">To Do</option>
          <option value="progress">In Progress</option>
          <option value="review">In Review</option>
          <option value="done">Completed</option>
          <option value="blocked">Blocked</option>
        </Select>
        <Select label="Order" value={order} onChange={narrow(setOrder)}>
          <option value="newest">Newest first</option>
          <option value="hours">Most hours first</option>
        </Select>
      </div>
      <Table
        label="Tasks"
        pinFirst
        columns={COLUMNS}
        rows={found.slice((page - 1) * ON_A_PAGE, page * ON_A_PAGE).map((task) => ({
          id: task.id,
          cells: { ...task, status: <StatusBadge status={task.status} />, hours: task.hours.toFixed(1) },
        }))}
        empty={<>No task matches these filters. <Button size="sm" onClick={clear}>Clear filters</Button></>}
      />
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--os-space-4)' }}>
        <span style={{ color: 'var(--os-muted)' }}><span role="status">{found.length} of {TASKS.length} tasks</span> · Example data</span>
        {pages > 1 && <Pagination page={page} count={pages} onPageChange={setPage} />}
      </div>
    </div>
  )
}
