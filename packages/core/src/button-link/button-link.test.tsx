import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef } from 'react'
import { expect, test, vi } from 'vitest'
import { ButtonLink } from './button-link.tsx'

test('is a link: native props and ref reach it', () => {
  const ref = createRef<HTMLAnchorElement>()
  render(<ButtonLink href="/tasks" ref={ref} className="mine">Open tasks</ButtonLink>)
  const link = screen.getByRole<HTMLAnchorElement>('link', { name: 'Open tasks' })
  expect(ref.current).toBe(link)
  expect([link.getAttribute('href'), link.getAttribute('type'), link.className.split(' ').at(-1)]).toEqual(['/tasks', null, 'mine'])
})

test('with render, that element gets the look, the props and the text, and keeps its own', async () => {
  const onClick = vi.fn((event) => event.preventDefault())
  const Router = (props: React.ComponentProps<'a'>) => <a data-router="" {...props} />
  render(<ButtonLink render={<Router href="/agents" className="theirs" />} onClick={onClick} className="mine">Agents</ButtonLink>)
  const link = screen.getByRole('link', { name: 'Agents' })
  expect([link.getAttribute('href'), link.hasAttribute('data-router')]).toEqual(['/agents', true])
  expect(link.className.split(' ').slice(-2)).toEqual(['theirs', 'mine'])
  expect(link.className.split(' ').length).toBeGreaterThan(2)
  await userEvent.click(link)
  expect(onClick).toHaveBeenCalledOnce()
})

test('a prop that is undefined or an empty text takes nothing from the element', async () => {
  const onClick = vi.fn((event) => event.preventDefault())
  render(<ButtonLink onClick={undefined} title={undefined} render={<a href="/x" title="Theirs" onClick={onClick}>Own text</a>}>{false}</ButtonLink>)
  const link = screen.getByRole('link', { name: 'Own text' })
  expect(link.title).toBe('Theirs')
  await userEvent.click(link)
  expect(onClick).toHaveBeenCalledOnce()
})

test('a link needs somewhere to go: href or render, by the type', () => {
  // @ts-expect-error neither href nor render
  void <ButtonLink>Nowhere</ButtonLink>
})
