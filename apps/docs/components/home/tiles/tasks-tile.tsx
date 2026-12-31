'use client'

import { Card, Checkbox, type Status, StatusBadge, TaskProgress } from '@88os/core'
import * as stylex from '@stylexjs/stylex'
import { useState } from 'react'

const TASKS: { name: string, status: Status }[] = [
  { name: 'Homepage copy', status: 'done' },
  { name: 'Price list for January', status: 'review' },
  { name: 'Stock sync', status: 'blocked' },
  { name: 'New product photos', status: 'progress' },
  { name: 'Reply to 3 reviews', status: 'done' },
]

const styles = stylex.create({
  card: { width: '100%', maxWidth: '440px' },
  // The card around it is its surface.
  progress: { padding: 0, backgroundColor: 'transparent', boxShadow: 'none' },
  tasks: { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', margin: 0, padding: 0, listStyleType: 'none' },
  task: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--os-space-2)', minHeight: '44px' },
})

/** A ticked task is completed. One that was completed before goes back to work. */
export function TasksTile() {
  const [ticked, setTicked] = useState(() => TASKS.map(({ status }) => status === 'done'))
  return (
    <Card as="div" {...stylex.props(styles.card)}>
      <TaskProgress title="This week" done={ticked.filter(Boolean).length} total={TASKS.length} unit="tasks" {...stylex.props(styles.progress)} />
      <ul data-parts {...stylex.props(styles.tasks)}>
        {TASKS.map(({ name, status }, i) => (
          <li key={name} {...stylex.props(styles.task)}>
            <Checkbox label={name} checked={ticked[i]} onChange={() => setTicked(ticked.map((on, at) => at === i ? !on : on))} />
            <StatusBadge status={ticked[i] ? 'done' : status === 'done' ? 'progress' : status} />
          </li>
        ))}
      </ul>
    </Card>
  )
}
