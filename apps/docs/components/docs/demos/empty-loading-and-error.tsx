'use client'

import { Button, DenseList, EmptyState, SegmentedControl, Skeleton, StatusBadge } from '@88os/core'
import { useEffect, useState } from 'react'

const STATES = [
  { value: 'loading', label: 'Loading' },
  { value: 'empty', label: 'Empty' },
  { value: 'error', label: 'Error' },
  { value: 'ready', label: 'Tasks' },
]
const TASKS = [
  { href: '#task-042', lead: 'TASK-042', title: 'Telegram task UX', badge: <StatusBadge status="todo" /> },
  { href: '#task-031', lead: 'TASK-031', title: 'MCP Sync Server', badge: <StatusBadge status="progress" /> },
  { href: '#task-027', lead: 'TASK-027', title: 'Send the March report', badge: <StatusBadge status="review" /> },
]

export function ListStatesDemo() {
  const [state, setState] = useState('empty')
  const [asking, setAsking] = useState(false)

  // Stands for the answer of your server.
  useEffect(() => {
    if (!asking) return
    const timer = setTimeout(() => {
      setAsking(false)
      setState('ready')
    }, 1200)
    return () => clearTimeout(timer)
  }, [asking])

  function choose(next: string) {
    setAsking(false)
    setState(next)
  }
  function tryAgain() {
    setState('loading')
    setAsking(true)
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 'var(--os-space-6)', width: '100%', maxWidth: '640px' }}>
      <SegmentedControl label="State of the list" size="sm" options={STATES} value={state} onValueChange={choose} />
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', alignContent: 'start', minHeight: '220px' }}>
        {state === 'loading' && <Skeleton label="Loading tasks" lines={4} />}
        {state === 'empty' && (
          <EmptyState titleAs="h2" title="No tasks yet" action={<Button variant="primary" onClick={() => setState('ready')}>Create task</Button>}>
            Create the first task, or send one to the Telegram bot.
          </EmptyState>
        )}
        {state === 'error' && (
          <EmptyState role="alert" titleAs="h2" title="Tasks did not load" action={<Button onClick={tryAgain}>Try again</Button>}>
            Could not reach the server. Your data is safe.
          </EmptyState>
        )}
        {state === 'ready' && <DenseList aria-label="Tasks" items={TASKS} />}
      </div>
      <span style={{ color: 'var(--os-muted)' }}>Example data</span>
    </div>
  )
}
