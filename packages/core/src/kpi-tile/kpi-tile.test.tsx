import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { KpiTile } from './kpi-tile.tsx'

test('says what is counted, the number, then the change', () => {
  render(<KpiTile label="Open tasks" value={128} change="+8 vs last week" />)
  expect([...screen.getByRole('article').children].map((part) => part.textContent)).toEqual(['Open tasks', '128', '+8 vs last week'])
})

test('shows a zero, leaves no empty element without a change, and passes native props', () => {
  render(<KpiTile label="Blocked" value={0} id="k" className="mine" />)
  const tile = screen.getByRole('article')
  expect([tile.id, tile.children.length, tile.textContent, tile.className.split(' ').at(-1)]).toEqual(['k', 2, 'Blocked0', 'mine'])
})
