import { render, screen } from '@testing-library/react'
import type { ComponentProps } from 'react'
import { expect, test } from 'vitest'
import { Breadcrumb } from './breadcrumb.tsx'

const Link = (props: ComponentProps<'a'>) => <a data-router="" {...props} />

test('links to every level but this page, and a level without a link is a word', () => {
  render(<Breadcrumb items={[{ label: 'Projects', href: '/projects' }, { label: '…' }, { label: 'Task OS' }]} className="mine" />)
  const nav = screen.getByRole('navigation', { name: 'Breadcrumb' })
  expect(screen.getAllByRole('listitem')).toHaveLength(3)
  expect(screen.getAllByRole('link').map((link) => link.getAttribute('href'))).toEqual(['/projects'])
  expect([...nav.querySelectorAll('[aria-current]')].map((here) => [here.textContent, here.getAttribute('aria-current')])).toEqual([['Task OS', 'page']])
  expect(nav.className.split(' ').at(-1)).toBe('mine')
})

test('takes the link of a router, also for this page', () => {
  render(<Breadcrumb label="Path" items={[{ label: 'Projects', render: <Link href="/projects" /> }, { label: 'Task OS', render: <Link href="/projects/os" /> }]} />)
  const links = screen.getAllByRole('link')
  expect(links.map((link) => [link.textContent, link.getAttribute('href'), link.hasAttribute('data-router'), link.getAttribute('aria-current')])).toEqual([['Projects', '/projects', true, null], ['Task OS', '/projects/os', true, 'page']])
})
