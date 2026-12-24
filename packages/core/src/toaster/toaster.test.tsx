import { act, fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useEffect } from 'react'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { toast, Toaster, type ToasterProps } from './toaster.tsx'

beforeEach(() => { vi.useFakeTimers({ shouldAdvanceTime: true }) })
afterEach(() => { vi.useRealTimers() })

const pass = (ms: number) => act(() => vi.advanceTimersByTimeAsync(ms))
const add = (title: string, description?: string) => act(async () => { toast({ title, description }) })
const toasts = () => screen.queryAllByRole('dialog')
const show = async (props: ToasterProps = {}) => {
  render(<><Toaster {...props} /><button>Page</button></>)
  await add('Task created', 'TASK-043 is in Backlog.')
}

test('a toast is added to a named live region, named and described by its texts', async () => {
  await show()
  const region = screen.getByRole('region', { name: 'Notifications' })
  expect(region.getAttribute('aria-live')).toBe('polite')
  const item = screen.getByRole('dialog', { name: 'Task created' })
  expect(region.contains(item)).toBe(true)
  expect(document.getElementById(item.getAttribute('aria-describedby')!)?.textContent).toBe('TASK-043 is in Backlog.')
})

test('it is gone after 5 seconds, not before', async () => {
  await show()
  await pass(4000)
  expect(toasts()).toHaveLength(1)
  await pass(2000)
  expect(toasts()).toHaveLength(0)
})

test.each([
  ['the pointer is on it', () => { fireEvent.mouseEnter(screen.getByRole('region')) }],
  ['it has the focus', () => act(async () => { screen.getByRole('button', { name: 'Dismiss' }).focus() })],
])('it stays while %s', async (_name, hold) => {
  await show()
  await hold()
  await pass(20000)
  expect(toasts()).toHaveLength(1)
})

test('Dismiss closes it, and a screen reader finds the button at any time', async () => {
  await show()
  const button = screen.getByRole('button', { name: 'Dismiss' })
  expect(button.getAttribute('aria-hidden')).not.toBe('true')
  await userEvent.click(button)
  await pass(1000)
  expect(toasts()).toHaveLength(0)
})

test('F6 goes to the toasts, and Escape closes the one with the focus', async () => {
  await show()
  screen.getByRole('button', { name: 'Page' }).focus()
  await userEvent.keyboard('{F6}')
  expect(document.activeElement).toBe(screen.getByRole('region'))
  await userEvent.tab()
  expect(document.activeElement).toBe(screen.getByRole('dialog'))
  await userEvent.keyboard('{Escape}')
  await pass(1000)
  expect(toasts()).toHaveLength(0)
  expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Page' }))
})

test('at most 3 at once: the oldest is out of reach', async () => {
  await show()
  for (const title of ['Two', 'Three', 'Four']) await add(title)
  const items = [...screen.getByRole('region').querySelectorAll('[role="dialog"]')]
  expect(items.map((item) => [item.textContent?.startsWith('Task created'), item.hasAttribute('inert')])).toEqual([[false, false], [false, false], [false, false], [true, true]])
})

test('the words are props', async () => {
  await show({ label: 'Thông báo', dismissLabel: 'Bỏ qua' })
  expect(screen.getByRole('region', { name: 'Thông báo' })).toBeTruthy()
  expect(screen.getByRole('button', { name: 'Bỏ qua' })).toBeTruthy()
})

test('a toast from an effect shows when Toaster stands before that part of the page', async () => {
  const Page = () => { useEffect(() => { toast({ title: 'Loaded' }) }, []); return null }
  render(<><Toaster /><Page /></>)
  await pass(0)
  expect(screen.getByRole('dialog', { name: 'Loaded' })).toBeTruthy()
})
