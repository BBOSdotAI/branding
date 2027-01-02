import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'
import { Button } from './button.tsx'

test('is type="button" unless told otherwise, and passes native props and the class through', () => {
  render(<><Button className="mine" data-id="7">Save</Button><Button type="submit">Send</Button></>)
  const save = screen.getByRole('button', { name: 'Save' })
  expect(save).toHaveProperty('type', 'button')
  expect(save.dataset.id).toBe('7')
  expect(save.className.split(' ').at(-1)).toBe('mine')
  expect(screen.getByRole('button', { name: 'Send' })).toHaveProperty('type', 'submit')
})

test('an ordinary button has no aria-busy and no aria-disabled', () => {
  render(<Button>Save</Button>)
  expect(screen.getByRole('button').hasAttribute('aria-busy')).toBe(false)
  expect(screen.getByRole('button').hasAttribute('aria-disabled')).toBe(false)
})

test('loading ignores clicks, submits nothing and keeps the focus', async () => {
  const user = userEvent.setup()
  const onClick = vi.fn()
  const onSubmit = vi.fn((event) => event.preventDefault())
  const form = (loading: boolean) => (
    <form onSubmit={onSubmit}>
      <input aria-label="Name" />
      <Button type="submit" loading={loading} onClick={onClick}>Send</Button>
    </form>
  )
  const { rerender } = render(form(false))
  const button = screen.getByRole('button')
  await user.click(button)
  expect([onClick.mock.calls.length, onSubmit.mock.calls.length]).toEqual([1, 1])

  rerender(form(true))
  expect(document.activeElement).toBe(button)
  expect(button.getAttribute('aria-busy')).toBe('true')
  expect(button.getAttribute('aria-disabled')).toBe('true')
  await user.click(button)
  await user.keyboard('{Enter}')
  await user.type(screen.getByRole('textbox'), 'Ann{Enter}')
  expect([onClick.mock.calls.length, onSubmit.mock.calls.length]).toEqual([1, 1])
})

test('an icon button needs a name', () => {
  render(<Button iconOnly aria-label="Notifications"><svg /></Button>)
  screen.getByRole('button', { name: 'Notifications' })
  // @ts-expect-error aria-label is missing
  void <Button iconOnly><svg /></Button>
})

test('each size and the outline look have their own class, and a small icon button stays round', () => {
  render(<><Button>a</Button><Button size="sm">b</Button><Button size="lg">c</Button><Button variant="outline">d</Button><Button size="sm" iconOnly aria-label="e">×</Button></>)
  expect(new Set(screen.getAllByRole('button').map((button) => button.className)).size).toBe(5)
})
