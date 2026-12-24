import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { AppDock, type AppDockProps } from './app-dock.tsx'

const icon = <svg aria-hidden="true" />
const items: AppDockProps['items'] = [{ label: 'Home', href: '/', icon, current: true }, { label: 'Tasks', href: '/tasks', icon }, { label: 'Team', href: '/team', icon }]

test('a named navigation of links, each with an icon and a word, the current one marked', () => {
  render(<AppDock items={items} />)
  screen.getByRole('navigation', { name: 'Apps' })
  expect(screen.getAllByRole('link').map((link) => [link.textContent, link.getAttribute('href'), link.getAttribute('aria-current'), link.querySelector('svg') !== null]))
    .toEqual([['Home', '/', 'page', true], ['Tasks', '/tasks', null, true], ['Team', '/team', null, true]])
})

test('takes the link of a router and the words of the project', () => {
  render(<AppDock label="Ứng dụng" items={[{ label: 'Việc', href: '/v', icon, render: <a data-router aria-current="page" /> }]} hidden />)
  const link = screen.getByRole('link', { hidden: true })
  expect([link.getAttribute('href'), link.hasAttribute('data-router'), link.getAttribute('aria-current'), link.textContent]).toEqual(['/v', true, 'page', 'Việc'])
  const dock = link.closest('nav')!
  expect([dock.getAttribute('aria-label'), dock.hidden]).toEqual(['Ứng dụng', true])
})
