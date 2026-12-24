import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { DenseList, type DenseListProps } from './dense-list.tsx'

const items: DenseListProps['items'] = [
  { href: '#t42', title: 'Telegram task UX', lead: 'TASK-042', badge: <span>To Do</span> },
  { href: '#t31', title: 'Publish 12 posts', note: 'Publish Agent · Expires 24 Dec', current: true },
]
const links = () => screen.getAllByRole('link')

test('a list in which each row is one link, with its parts in reading order', () => {
  render(<DenseList items={items} aria-label="Tasks" />)
  expect(screen.getByRole('list', { name: 'Tasks' }).querySelectorAll('li > a')).toHaveLength(2)
  expect(links().map((link) => [link.getAttribute('href'), link.textContent])).toEqual([['#t42', 'TASK-042Telegram task UXTo Do'], ['#t31', 'Publish 12 posts Publish Agent · Expires 24 Dec']])
})

test('only the selected row is marked', () => {
  render(<DenseList items={items} />)
  expect(links().map((link) => link.getAttribute('aria-current'))).toEqual([null, 'true'])
})

test('takes the link of a router, and the attribute hides it', () => {
  render(<DenseList items={[{ href: '/t', title: 'Việc', render: <a data-router /> }]} hidden />)
  const link = screen.getByRole('link', { hidden: true })
  expect([link.getAttribute('href'), link.hasAttribute('data-router'), link.textContent, link.closest('ul')!.hidden]).toEqual(['/t', true, 'Việc', true])
})
