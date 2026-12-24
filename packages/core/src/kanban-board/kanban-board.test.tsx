import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { KanbanBoard, type KanbanBoardProps } from './kanban-board.tsx'

const columns: KanbanBoardProps['columns'] = [
  { status: 'todo', cards: [<article key="a">One</article>, <article key="b">Two</article>] },
  { status: 'blocked', statusLabel: 'Bị chặn', cards: [] },
]

test('a named region that the keyboard can reach, one column for each status with its count', () => {
  render(<KanbanBoard label="Sprint board" columns={columns} />)
  const board = screen.getByRole('region', { name: 'Sprint board' })
  expect(board.tabIndex).toBe(0)
  expect(screen.getAllByRole('heading', { level: 2 }).map((heading) => heading.textContent)).toEqual(['To Do', 'Bị chặn'])
  expect([...board.children].map((column) => [column.querySelector('header')!.textContent, column.querySelectorAll('article').length])).toEqual([['To Do2', 2], ['Bị chặn0', 0]])
})

test('takes the props of its region', () => {
  render(<KanbanBoard label="Sprint board" columns={columns} hidden />)
  expect(screen.getByRole('region', { hidden: true }).hidden).toBe(true)
})
