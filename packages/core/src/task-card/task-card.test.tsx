import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { TaskCard } from './task-card.tsx'

const link = <a href="#task-031" className="router">MCP Sync Server</a>

test('the link in the title is named by the title only and is the one thing to tab to', () => {
  render(<TaskCard taskId="TASK-031" priority="p0" due="Due today">{link}</TaskCard>)
  const title = screen.getByRole('link', { name: 'MCP Sync Server' })
  expect([title.getAttribute('href'), title.parentElement?.tagName, title.className.split(' ').at(-1)]).toEqual(['#task-031', 'H3', 'router'])
  expect(screen.getByRole('article').querySelectorAll('a, button, [tabindex]')).toHaveLength(1)
})

test('shows the facts it is given, and no empty element for the others', () => {
  render(<TaskCard taskId="TASK-031" priority="p2" due="Due 24 Dec">{link}</TaskCard>)
  expect([...screen.getByRole('article').children].map((part) => part.textContent)).toEqual(['TASK-031P2 Normal', 'MCP Sync Server', 'Due 24 Dec'])
})

test('owner, overdue and status, in the words of the project', () => {
  render(
    <TaskCard taskId="TASK-031" priority="p1" priorityLabel="P1 Cao" due="Hạn 24/12" owner="@member" overdue="Trễ 2 ngày" status="progress" statusLabel="Đang làm" titleAs="h2">{link}</TaskCard>,
  )
  screen.getByRole('heading', { level: 2, name: 'MCP Sync Server' })
  expect([...screen.getByRole('article').children].map((part) => part.textContent)).toEqual(['TASK-031P1 Cao', 'MCP Sync Server', '@member · Hạn 24/12', 'Trễ 2 ngày', 'Đang làm'])
})
