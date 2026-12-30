import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'
import { Button } from '../button/button.tsx'
import { Tooltip } from './tooltip.tsx'

const TEXT = 'The agent keeps its place in the queue.'
const pause = (props = {}) => <Tooltip text={TEXT} trigger={<Button>Pause</Button>} {...props} />
const described = (element: HTMLElement) => element.getAttribute('aria-describedby')!.split(' ').map((id) => document.getElementById(id)?.textContent)

test('the text describes the trigger for a screen reader before it is shown', () => {
  render(pause())
  expect(screen.queryByRole('tooltip')).toBeNull()
  expect(described(screen.getByRole('button', { name: 'Pause' }))).toEqual([TEXT])
})

test('shows when the trigger gets the focus from the keyboard, and Escape hides it', async () => {
  render(pause())
  await userEvent.tab()
  expect((await screen.findByRole('tooltip')).textContent).toBe(TEXT)
  await userEvent.keyboard('{Escape}')
  await waitFor(() => expect(screen.queryByRole('tooltip')).toBeNull())
  expect(document.activeElement).toBe(screen.getByRole('button'))
})

test('keeps what described the trigger, and its click', async () => {
  const onClick = vi.fn()
  render(<><p id="why">Costs 2 credits.</p>{pause({ trigger: <Button aria-describedby="why" onClick={onClick}>Pause</Button> })}</>)
  expect(described(screen.getByRole('button'))).toEqual(['Costs 2 credits.', TEXT])
  await userEvent.click(screen.getByRole('button'))
  expect(onClick).toHaveBeenCalledTimes(1)
})

test('is added to the container, with the class of the project', async () => {
  const container = document.body.appendChild(document.createElement('div'))
  render(pause({ defaultOpen: true, container, className: 'mine' }))
  const tooltip = await screen.findByRole('tooltip')
  expect([container.contains(tooltip), tooltip.className.split(' ').at(-1)]).toEqual([true, 'mine'])
})
