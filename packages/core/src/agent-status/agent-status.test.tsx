import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { AgentStatus } from './agent-status.tsx'

test('every state says itself in words, never by colour alone', () => {
  const states = ['idle', 'queued', 'running', 'waiting', 'approval', 'done', 'failed', 'cancelled', 'offline'] as const
  render(<>{states.map((state) => <AgentStatus key={state} state={state} data-testid={state} />)}</>)
  expect(states.map((state) => screen.getByTestId(state).textContent)).toEqual(['Idle', 'Queued', 'Running', 'Waiting', 'Approval required', 'Done', 'Failed', 'Cancelled', 'Offline'])
})

test('a project puts its own words inside, and native props pass through', () => {
  render(<AgentStatus state="done" className="mine" id="a">Xong</AgentStatus>)
  const status = screen.getByText('Xong')
  expect([status.id, status.tagName, status.className.split(' ').at(-1)]).toEqual(['a', 'SPAN', 'mine'])
})
