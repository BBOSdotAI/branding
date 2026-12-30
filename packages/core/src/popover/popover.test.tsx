import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'
import { Button } from '../button/button.tsx'
import { Checkbox } from '../checkbox/checkbox.tsx'
import { Popover, PopoverClose } from './popover.tsx'

const filter = (props = {}) => (
  <>
    <Popover title="Filter runs" description="Only for you." trigger={<Button>Filter</Button>} {...props}>
      <Checkbox label="Failed" />
      <PopoverClose render={<Button />}>Done</PopoverClose>
    </Popover>
    <p>Outside</p>
  </>
)
const trigger = () => screen.getByRole('button', { name: 'Filter' })

test('opens from the keyboard, is named and described, and the focus goes in', async () => {
  render(filter())
  expect(trigger().getAttribute('aria-expanded')).toBe('false')
  trigger().focus()
  await userEvent.keyboard('{Enter}')
  const popover = await screen.findByRole('dialog', { name: 'Filter runs' })
  expect(document.getElementById(popover.getAttribute('aria-describedby')!)?.textContent).toBe('Only for you.')
  await waitFor(() => expect(document.activeElement).toBe(screen.getByRole('checkbox')))
})

test.each([
  ['Escape', () => userEvent.keyboard('{Escape}')],
  ['PopoverClose', () => userEvent.click(screen.getByRole('button', { name: 'Done' }))],
])('%s closes it and the focus goes back to the trigger', async (_, close) => {
  render(filter())
  await userEvent.click(trigger())
  await screen.findByRole('dialog')
  await close()
  await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
  expect(document.activeElement).toBe(trigger())
})

test('a press outside closes it', async () => {
  render(filter({ defaultOpen: true }))
  await screen.findByRole('dialog')
  await userEvent.click(screen.getByText('Outside'))
  await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
})

test('is added to the container, with the class of the project', async () => {
  const container = document.body.appendChild(document.createElement('div'))
  render(filter({ defaultOpen: true, container, className: 'mine' }))
  const popover = await screen.findByRole('dialog')
  expect([container.contains(popover), popover.className.split(' ').at(-1)]).toEqual([true, 'mine'])
})
