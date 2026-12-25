import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { Table, type TableProps } from './table.tsx'

const columns: TableProps['columns'] = [{ key: 'id', header: 'ID', mono: true }, { key: 'title', header: 'Title', wrap: true }, { key: 'hours', header: 'Hours', numeric: true }]
const rows: TableProps['rows'] = [{ id: 'a', cells: { id: 'TASK-031', title: 'MCP Sync Server', hours: '12.5' } }, { id: 'b', cells: { id: 'TASK-027', title: <a href="#erd">Database ERD</a> } }]
const texts = (role: string) => screen.queryAllByRole(role).map((cell) => cell.textContent)

test('a table in a named region that the keyboard can reach', () => {
  render(<Table label="Tasks" columns={columns} rows={rows} />)
  const region = screen.getByRole('region', { name: 'Tasks' })
  expect(region.tabIndex).toBe(0)
  expect(region.querySelector('table')).toBe(screen.getByRole('table'))
  expect(screen.getAllByRole('columnheader').map((head) => [head.textContent, head.getAttribute('scope')])).toEqual([['ID', 'col'], ['Title', 'col'], ['Hours', 'col']])
})

test('each cell is under its column, and a missing one is empty', () => {
  render(<Table label="Tasks" columns={columns} rows={rows} />)
  expect(texts('cell')).toEqual(['TASK-031', 'MCP Sync Server', '12.5', 'TASK-027', 'Database ERD', ''])
})

test.each([[undefined, 'No data'], ['Chưa có việc', 'Chưa có việc']])('no rows says so in words, across the columns (%s)', (empty, words) => {
  render(<Table label="Tasks" columns={columns} rows={[]} empty={empty} />)
  expect([texts('cell'), (screen.getByRole('cell') as HTMLTableCellElement).colSpan]).toEqual([[words], 3])
})

test('takes the props of its frame', () => {
  render(<Table label="Tasks" columns={columns} rows={rows} className="mine" hidden />)
  const region = screen.getByRole('region', { hidden: true })
  expect([region.hidden, region.classList.contains('mine')]).toEqual([true, true])
})

test('pinFirst marks the first cell of each line, and not the words of an empty table', () => {
  const { rerender } = render(<Table label="Tasks" columns={columns} rows={rows} pinFirst />)
  const pinned = () => [...screen.getByRole('region').querySelectorAll('[data-pinned]')].map((cell) => cell.textContent)
  expect(pinned()).toEqual(['ID', 'TASK-031', 'TASK-027'])
  rerender(<Table label="Tasks" columns={columns} rows={[]} pinFirst />)
  expect(pinned()).toEqual(['ID'])
  rerender(<Table label="Tasks" columns={columns} rows={rows} />)
  expect(pinned()).toEqual([])
})
