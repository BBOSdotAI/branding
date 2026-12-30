import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'
import { Button } from '../button/button.tsx'
import { Menu, type MenuProps } from './menu.tsx'

const GROUPS: MenuProps['groups'] = [
  { items: [{ id: 'open', label: 'Open run', href: '/runs/9' }, { id: 'copy', label: 'Copy link' }] },
  { label: 'Careful', items: [{ id: 'retry', label: 'Run again', disabled: true }, { id: 'delete', label: 'Delete run', danger: true }] },
]
const menu = (props: Partial<MenuProps> = {}) => <Menu trigger={<Button>Actions</Button>} groups={GROUPS} {...props} />
const trigger = () => screen.getByRole('button', { name: 'Actions' })

test('opens from the keyboard, is named by its button, and the arrow keys and Enter run an action once', async () => {
  const onSelect = vi.fn()
  render(menu({ onSelect }))
  trigger().focus()
  await userEvent.keyboard('{Enter}')
  await screen.findByRole('menu', { name: 'Actions' })
  await waitFor(() => expect(document.activeElement).toBe(screen.getByRole('menuitem', { name: 'Open run' })))
  await userEvent.keyboard('{ArrowDown}{Enter}')
  expect(onSelect.mock.calls).toEqual([['copy']])
  await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
  expect(document.activeElement).toBe(trigger())
})

test('a key that is held after it opened the menu runs nothing', async () => {
  const onSelect = vi.fn()
  render(menu({ onSelect, defaultOpen: true }))
  const item = await screen.findByRole('menuitem', { name: 'Copy link' })
  item.focus()
  for (const key of ['Enter', ' ']) expect(fireEvent.keyDown(item, { key, repeat: true })).toBe(false)
  expect(onSelect).not.toHaveBeenCalled()
})

test('a disabled action runs nothing, and a group is named by its label', async () => {
  const onSelect = vi.fn()
  render(menu({ onSelect, defaultOpen: true }))
  const item = await screen.findByRole('menuitem', { name: 'Run again' })
  expect(item.getAttribute('aria-disabled')).toBe('true')
  fireEvent.click(item)
  expect(onSelect).not.toHaveBeenCalled()
  screen.getByRole('group', { name: 'Careful' })
})

test('an item with href is a link, also the link of a router', async () => {
  const Link = (props: object) => <a data-router {...props} />
  render(menu({ defaultOpen: true, groups: [{ items: [{ id: 'a', label: 'Open run', href: '/runs/9' }, { id: 'b', label: 'All runs', href: '/runs', render: <Link /> }] }] }))
  const [plain, routed] = await screen.findAllByRole('menuitem')
  expect([plain!.tagName, plain!.getAttribute('href')]).toEqual(['A', '/runs/9'])
  expect([routed!.hasAttribute('data-router'), routed!.getAttribute('href'), routed!.textContent]).toEqual([true, '/runs', 'All runs'])
})

test('is added to the container, with the class of the project', async () => {
  const container = document.body.appendChild(document.createElement('div'))
  render(menu({ defaultOpen: true, container, className: 'mine' }))
  const popup = await screen.findByRole('menu')
  expect([container.contains(popup), popup.className.split(' ').at(-1)]).toEqual([true, 'mine'])
})
