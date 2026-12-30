import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { expect, test } from 'vitest'
import { RunTimeline, type RunTimelineProps } from './run-timeline.tsx'

const agent = { kind: 'agent', name: 'Publish Agent' } as const
const EVENTS: RunTimelineProps['events'] = [
  { id: 'e1', at: '14:02', actor: { kind: 'person', name: 'Lan Tran' }, state: 'done', title: 'Started the run' },
  { id: 'e2', at: '14:03', actor: agent, state: 'failed', title: 'Read the calendar', detail: 'The calendar is private.' },
  { id: 'e3', at: '14:05', actor: agent, state: 'approval', title: 'Publish 12 posts', content: <button type="button">Approve</button> },
]
const rows = () => screen.getAllByRole('listitem').map((row) => row.textContent)

test('reads each step in order: what, its state, who, when and why', () => {
  render(<RunTimeline label="Run 12" events={EVENTS} />)
  screen.getByRole('group', { name: 'Run 12' })
  expect(rows()).toEqual(['Started the runDoneLLan Tran14:02', 'Read the calendarFailedPPublish Agent14:03The calendar is private.', 'Publish 12 postsApproval requiredPPublish Agent14:05Approve'])
  expect(screen.queryByRole('img')).toBeNull()
})

test('only a run that goes on is announced', () => {
  const { rerender } = render(<RunTimeline label="Run 12" events={EVENTS} live />)
  screen.getByRole('log', { name: 'Run 12' })
  rerender(<RunTimeline label="Run 12" events={EVENTS} />)
  expect(screen.queryByRole('log')).toBeNull()
})

test('says that there are no steps yet, in the words of the project', () => {
  const { rerender } = render(<RunTimeline label="Run 12" events={[]} />)
  screen.getByText('No steps yet')
  rerender(<RunTimeline label="Run 12" events={EVENTS} labels={{ approval: 'Chờ duyệt' }} />)
  expect(rows()[2]).toContain('Chờ duyệt')
})

test('passes native props, the class and the ref', () => {
  const ref = createRef<HTMLDivElement>()
  render(<RunTimeline label="Run 12" events={[]} ref={ref} id="run" className="mine" />)
  const root = screen.getByRole('group')
  expect([ref.current, root.id, root.className.split(' ').at(-1)]).toEqual([root, 'run', 'mine'])
})
