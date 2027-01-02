import { fireEvent, render, screen } from '@testing-library/react'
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

test('a quick tap looks pressed for 100 ms, and a loading button never does', () => {
  vi.useFakeTimers({ toFake: ['setTimeout', 'performance'] })
  const onPointerDown = vi.fn()
  const { rerender } = render(<Button onPointerDown={onPointerDown}>Save</Button>)
  const button = screen.getByRole('button')
  const pressed = () => button.hasAttribute('data-pressed')
  fireEvent.pointerDown(button, { button: 0 })
  expect([onPointerDown.mock.calls.length, pressed()]).toEqual([1, true])
  vi.advanceTimersByTime(500)
  expect(pressed()).toBe(true)
  fireEvent.pointerUp(window)
  vi.advanceTimersByTime(0)
  expect(pressed()).toBe(false)

  fireEvent.pointerDown(button, { button: 0 })
  fireEvent.pointerUp(window)
  vi.advanceTimersByTime(99)
  expect(pressed()).toBe(true)
  vi.advanceTimersByTime(1)
  expect(pressed()).toBe(false)

  fireEvent.pointerDown(button, { button: 2 })
  expect(pressed()).toBe(false)
  rerender(<Button loading>Save</Button>)
  fireEvent.pointerDown(button, { button: 0 })
  expect(pressed()).toBe(false)
  vi.useRealTimers()
})

test('done shows a mark without a word of its own, and the button can still be pressed', async () => {
  const onClick = vi.fn()
  const marks = () => screen.getByRole('button').querySelectorAll('[aria-hidden]').length
  const { rerender } = render(<Button onClick={onClick}>Save</Button>)
  expect(marks()).toBe(0)
  rerender(<Button done onClick={onClick}>Saved</Button>)
  const button = screen.getByRole('button', { name: 'Saved' })
  expect([marks(), button.hasAttribute('aria-busy'), button.hasAttribute('aria-disabled')]).toEqual([1, false, false])
  await userEvent.click(button)
  expect(onClick).toHaveBeenCalledTimes(1)
})

test('the same mark goes from loading to done, so that it can turn into the tick', () => {
  const { rerender } = render(<Button loading>Saving</Button>)
  const mark = screen.getByRole('button').querySelector('[aria-hidden]')
  rerender(<Button loading={false} done>Saved</Button>)
  expect(screen.getByRole('button').querySelector('[aria-hidden]')).toBe(mark)
})

test('an icon button shows the mark in the place of its icon', () => {
  const { container, rerender } = render(<Button iconOnly aria-label="Save" loading={false}><svg /></Button>)
  expect([container.querySelectorAll('svg').length, container.querySelectorAll('[aria-hidden]').length]).toEqual([1, 0])
  rerender(<Button iconOnly aria-label="Save" loading><svg /></Button>)
  expect([container.querySelectorAll('svg').length, container.querySelectorAll('[aria-hidden]').length]).toEqual([0, 1])
})

test('the shortcut is shown but is no part of the name', () => {
  render(<Button shortcut="N">New task</Button>)
  expect(screen.getByRole('button', { name: 'New task' }).textContent).toBe('New taskN')
})
