import { render, screen, within } from '@testing-library/react'
import { expect, test } from 'vitest'
import { TopBar } from './top-bar.tsx'

const crumbs = [{ label: 'Projects', href: '/projects' }, { label: 'Task OS', href: '/projects/task-os' }]

test('a header with the brand, a named breadcrumb whose last link is the current page, and what is on the right', () => {
  render(<TopBar brand={{ label: '88OS', href: '/' }} crumbs={crumbs}><button type="button">Create task</button></TopBar>)
  const bar = screen.getByRole('banner')
  expect(within(bar).getAllByRole('link').map((link) => [link.textContent, link.getAttribute('href'), link.getAttribute('aria-current')]))
    .toEqual([['88OS', '/', null], ['Projects', '/projects', null], ['Task OS', '/projects/task-os', 'page']])
  expect(within(screen.getByRole('navigation', { name: 'Breadcrumb' })).getByRole('list').children).toHaveLength(2)
  within(bar).getByRole('button', { name: 'Create task' })
})

test('a brand without a place to go is words, and nothing is drawn around what was not given', () => {
  render(<TopBar brand={{ label: '88OS' }} crumbs={[]}>{false}</TopBar>)
  const bar = screen.getByRole('banner')
  expect([bar.textContent, bar.children.length, bar.querySelector('a, nav')]).toEqual(['88OS', 1, null])
})

test('takes the links of a router and the words of the project', () => {
  render(<TopBar brand={{ label: '88OS', render: <a href="/" data-router="brand" /> }} crumbs={[{ label: 'Dự án', href: '/p', render: <a data-router="crumb" /> }]} crumbsLabel="Đường dẫn" id="bar" />)
  expect(screen.getAllByRole('link').map((link) => [link.dataset.router, link.getAttribute('href'), link.textContent]))
    .toEqual([['brand', '/', '88OS'], ['crumb', '/p', 'Dự án']])
  screen.getByRole('navigation', { name: 'Đường dẫn' })
  expect(screen.getByRole('banner').id).toBe('bar')
})
