import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef } from 'react'
import { expect, test, vi } from 'vitest'
import { Button } from '../button/button.tsx'
import { Dialog, DialogClose } from './dialog.tsx'

const rejectDialog = (props = {}) => (
  <Dialog
    title="Reject task"
    description="The task goes back to In Progress."
    trigger={<Button>Reject</Button>}
    actions={<><Button variant="primary">Send back</Button><DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose></>}
    {...props}
  >
    <input aria-label="Reason" />
  </Dialog>
)

test('the trigger opens it, and it is named and described by its texts', async () => {
  render(rejectDialog())
  expect(screen.queryByRole('dialog')).toBe(null)
  await userEvent.click(screen.getByRole('button', { name: 'Reject' }))
  const dialog = await screen.findByRole('dialog', { name: 'Reject task' })
  expect(document.getElementById(dialog.getAttribute('aria-describedby')!)?.textContent).toBe('The task goes back to In Progress.')
  await waitFor(() => expect(document.activeElement).toBe(screen.getByRole('textbox')))
})

test.each([
  ['Escape', () => userEvent.keyboard('{Escape}')],
  ['DialogClose', () => userEvent.click(screen.getByRole('button', { name: 'Cancel' }))],
])('%s closes it and the focus goes back to the trigger', async (_, close) => {
  render(rejectDialog())
  await userEvent.click(screen.getByRole('button', { name: 'Reject' }))
  await screen.findByRole('dialog')
  await close()
  await waitFor(() => expect(screen.queryByRole('dialog')).toBe(null))
  expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Reject' }))
})

test('without a description it does not point to one', async () => {
  render(rejectDialog({ description: undefined, defaultOpen: true }))
  expect((await screen.findByRole('dialog')).hasAttribute('aria-describedby')).toBe(false)
})

test('passes native props, the class and the ref to the dialog element', async () => {
  const ref = createRef<HTMLDivElement>()
  render(rejectDialog({ defaultOpen: true, id: 'reject', 'data-step': '2', className: 'mine', ref }))
  const dialog = await screen.findByRole('dialog')
  expect([dialog.id, dialog.dataset.step, dialog.className.split(' ').at(-1), ref.current]).toEqual(['reject', '2', 'mine', dialog])
})

test('is added to the container, so a theme on that element reaches it', async () => {
  const container = document.body.appendChild(document.createElement('div'))
  render(rejectDialog({ defaultOpen: true, container }))
  expect(container.contains(await screen.findByRole('dialog'))).toBe(true)
})

test('a container that is not there yet (ref.current on the first render) does not lose the dialog', async () => {
  render(rejectDialog({ defaultOpen: true, container: null }))
  await screen.findByRole('dialog')
})

test('controlled: it asks to close and stays open until the owner agrees', async () => {
  const onOpenChange = vi.fn()
  render(rejectDialog({ open: true, onOpenChange }))
  await screen.findByRole('dialog')
  await userEvent.keyboard('{Escape}')
  expect(onOpenChange.mock.calls[0]?.[0]).toBe(false)
  screen.getByRole('dialog')
})

test('the line over the title and the keys are shown, and neither is part of its name', async () => {
  render(<Dialog defaultOpen meta="AGT-04" title="Delete it?" hints={[{ keys: 'Esc', label: 'Close' }]} />)
  const dialog = await screen.findByRole('dialog', { name: 'Delete it?' })
  expect(dialog.textContent).toBe('AGT-04Delete it?EscClose')
})
