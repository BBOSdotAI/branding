import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { StatusBadge } from './badge.tsx'

test('every status says itself in words, never by colour alone', () => {
  const statuses = ['backlog', 'todo', 'progress', 'review', 'done', 'blocked'] as const
  render(<>{statuses.map((status) => <StatusBadge key={status} status={status} data-testid={status} />)}</>)
  expect(statuses.map((status) => screen.getByTestId(status).textContent)).toEqual(['Backlog', 'To Do', 'In Progress', 'In Review', 'Completed', 'Blocked'])
})

test('a project puts its own words inside, and native props pass through', () => {
  render(<StatusBadge status="done" className="mine" id="s">Hoàn thành</StatusBadge>)
  const badge = screen.getByText('Hoàn thành')
  expect([badge.id, badge.tagName, badge.className.split(' ').at(-1)]).toEqual(['s', 'SPAN', 'mine'])
})

test('as="h2" heads a board column', () => {
  render(<StatusBadge status="todo" as="h2" />)
  screen.getByRole('heading', { level: 2, name: 'To Do' })
})
