import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'
import type { ToolCallData } from '../run-types.ts'
import { duration } from './duration.ts'
import { ToolCall, type ToolCallProps } from './tool-call.tsx'

const FAILED: ToolCallData = { id: 'c1', tool: 'crm.search_orders', state: 'failed', input: '{ "week": 52 }', error: 'The CRM did not answer in 30 s.', durationMs: 30_000 }
const call = (data: Partial<ToolCallData> = {}, props: Partial<ToolCallProps> = {}) => <ToolCall call={{ ...FAILED, ...data }} {...props} />
const summary = () => document.querySelector('summary')!.textContent

test('one line says the tool, the state and the time, and the rest opens', async () => {
  const { container } = render(call({ state: 'done', error: undefined, output: '14 orders', durationMs: 1240 }))
  screen.getByRole('group', { name: 'crm.search_orders' })
  expect(summary()).toBe('crm.search_ordersDone1.2 s')
  const details = container.querySelector('details')!
  expect(details.open).toBe(false)
  await userEvent.click(container.querySelector('summary')!)
  expect(details.open).toBe(true)
  expect(screen.getByRole('region', { name: 'crm.search_orders: Output' }).textContent).toBe('14 orders')
})

test('the error is on the page while the call is closed', () => {
  const { container } = render(call())
  expect(container.querySelector('details')!.open).toBe(false)
  expect(screen.getByText(FAILED.error!).closest('details')).toBeNull()
})

test('a time that nobody measured is not 0, and a call that still runs has none yet', () => {
  const { rerender } = render(call({ state: 'done', durationMs: null }))
  expect(summary()).toContain('n/a')
  rerender(call({ state: 'running', durationMs: null }))
  expect(summary()).toBe('crm.search_ordersRunning')
  rerender(call({ state: 'done', durationMs: 0 }))
  expect(summary()).toContain('0 ms')
})

test('retry sends one request while the server answers, then shows why it refused and unlocks', async () => {
  let answer!: (message?: string) => void
  const onRetry = vi.fn(() => new Promise<string | void>((resolve) => { answer = resolve }))
  render(call({}, { onRetry }))
  const button = () => screen.getByRole('button')
  act(() => { button().click(); button().click() })
  expect(onRetry.mock.calls).toEqual([['c1']])
  expect([button().textContent, button().getAttribute('aria-disabled')]).toEqual(['Trying again', 'true'])
  await act(async () => answer('The agent is paused.'))
  expect(screen.getByRole('alert').textContent).toBe('The agent is paused.')
  expect([button().textContent, button().getAttribute('aria-disabled')]).toEqual(['Try again', null])
})

test('only a failed or cancelled call can run again', () => {
  const onRetry = vi.fn()
  const { rerender } = render(call({ state: 'cancelled' }, { onRetry }))
  screen.getByRole('button', { name: 'Try again' })
  for (const state of ['running', 'done', 'approval'] as const) {
    rerender(call({ state }, { onRetry }))
    expect(screen.queryByRole('button')).toBeNull()
  }
})

test('text from a tool stays text, and the words can be replaced', () => {
  const { container } = render(call({ output: '<img src=x onerror=alert(1)>' }, { defaultOpen: true, labels: { failed: 'Lỗi', output: 'Kết quả' } }))
  expect(container.querySelector('img')).toBeNull()
  expect(screen.getByRole('region', { name: 'crm.search_orders: Kết quả' }).textContent).toBe('<img src=x onerror=alert(1)>')
  expect(summary()).toContain('Lỗi')
})

test.each([[0, '0 ms'], [999, '999 ms'], [1000, '1.0 s'], [59_949, '59.9 s'], [59_960, '1 min 0 s'], [125_400, '2 min 5 s']])('%i ms is %s', (ms, text) => {
  expect(duration(ms)).toBe(text)
})
