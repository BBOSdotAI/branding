import { act, fireEvent, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'
import { ApprovalCard, type ApprovalCardProps } from './approval-card.tsx'

/** A server whose answer the test gives by hand. */
function server() {
  let answer!: (message?: string) => void
  let fail!: () => void
  const request = vi.fn(() => new Promise<string | void>((resolve, reject) => {
    answer = resolve
    fail = () => reject(new Error('offline'))
  }))
  return { request, answer: (message?: string) => act(async () => answer(message)), fail: () => act(async () => fail()) }
}

const card = (props: Partial<ApprovalCardProps> = {}) => (
  <ApprovalCard requestId="r1" revision={7} action="Publish 12 posts" requestedBy="Publish Agent" permission="Post to Facebook" expires="24 Dec 17:00" {...props} />
)
const approve = () => screen.getByRole('button', { name: /^Approv/ })
const reject = () => screen.getByRole('button', { name: /^Reject(ing)?$/ })
const reason = () => screen.getByRole<HTMLTextAreaElement>('textbox', { name: 'Reason' })
const locked = (...buttons: HTMLElement[]) => buttons.map((button) => button.getAttribute('aria-disabled') === 'true')

test('says what will happen, who asks, the permission, when it expires and what was prepared', () => {
  render(card({ onApprove: vi.fn(), onReject: vi.fn(), children: <p>Post 1</p> }))
  screen.getByRole('article', { name: 'Publish 12 posts' })
  expect(screen.getByRole('status').textContent).toBe('Approval required')
  expect([...screen.getByRole('article').querySelectorAll('dt, dd')].map((part) => part.textContent))
    .toEqual(['Requested by', 'Publish Agent', 'Permission', 'Post to Facebook', 'Expires', '24 Dec 17:00'])
  screen.getByRole('heading', { level: 4, name: 'What the agent prepared' })
  expect([approve(), reject()].map((button) => button.getAttribute('aria-describedby'))).toEqual([screen.getByRole('heading', { level: 3 }).id, screen.getByRole('heading', { level: 3 }).id])
})

test('sends one decision, with the revision on screen, even for two clicks before the screen changes', async () => {
  const { request } = server()
  render(card({ onApprove: request, onReject: vi.fn() }))
  approve().focus()
  act(() => { approve().click(); approve().click() })
  await userEvent.click(approve())
  expect(request.mock.calls).toEqual([['r1', 7]])
  expect(locked(approve(), reject())).toEqual([true, true])
  expect([approve().textContent, approve().getAttribute('aria-busy'), document.activeElement === approve()]).toEqual(['Approving', 'true', true])
  await userEvent.click(reject())
  expect(screen.queryByRole('dialog')).toBeNull()
})

test('stays locked after the server accepts, until the status or the revision changes', async () => {
  const { request, answer } = server()
  const { rerender } = render(card({ onApprove: request, onReject: vi.fn() }))
  await userEvent.click(approve())
  await answer()
  expect(locked(approve(), reject())).toEqual([true, true])
  rerender(card({ onApprove: request, onReject: vi.fn(), revision: 8 }))
  expect(locked(approve(), reject())).toEqual([false, false])
  rerender(card({ onApprove: request, onReject: vi.fn(), status: 'approved', decidedBy: '@admin · 23 Dec 14:05' }))
  expect(screen.queryByRole('button')).toBeNull()
  expect(screen.getByRole('status').textContent).toBe('Approved')
  expect(screen.getByRole('article').textContent).toContain('Decided by@admin · 23 Dec 14:05')
})

test('shows why the server refused, or that it could not be reached, and unlocks', async () => {
  const { request, answer, fail } = server()
  render(card({ onApprove: request, onReject: vi.fn() }))
  await userEvent.click(approve())
  await answer('You may not decide this.')
  expect(screen.getByRole('alert').textContent).toBe('You may not decide this.')
  expect(locked(approve(), reject())).toEqual([false, false])
  await userEvent.click(approve())
  expect(screen.queryByRole('alert')).toBeNull()
  await fail()
  expect(screen.getByRole('alert').textContent).toBe('Could not send the decision. Check your connection and try again.')
  expect(request).toHaveBeenCalledTimes(2)
})

test('another request starts clean: no lock, no error and no typed reason', async () => {
  const { request, answer } = server()
  const onReject = vi.fn()
  const { rerender } = render(card({ onApprove: request, onReject }))
  await userEvent.click(reject())
  await userEvent.type(reason(), 'Draft')
  await userEvent.click(screen.getByRole('button', { name: 'Cancel' }))
  await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
  await userEvent.click(approve())
  rerender(card({ requestId: 'r2', onApprove: request, onReject }))
  expect(locked(approve(), reject())).toEqual([false, false])
  await answer('Too late.')
  expect(screen.queryByRole('alert')).toBeNull()
  await userEvent.click(reject())
  expect(reason().value).toBe('')
})

test('shows only the decisions that can be made', () => {
  const { rerender } = render(card())
  expect(screen.queryByRole('button')).toBeNull()
  rerender(card({ onApprove: vi.fn() }))
  expect(screen.getAllByRole('button').map((button) => button.textContent)).toEqual(['Approve'])
  rerender(card({ status: 'rejected', reason: 'No backup.', icon: <svg data-testid="icon" />, onApprove: vi.fn(), onReject: vi.fn() }))
  expect(screen.queryByRole('button')).toBeNull()
  screen.getByTestId('icon')
  expect(screen.getByRole('article').textContent).toContain('ReasonNo backup.')
})

test('takes the words of the project', () => {
  render(card({ onApprove: vi.fn(), labels: { pending: 'Chờ duyệt', approve: 'Duyệt', requestedBy: 'Người yêu cầu' } }))
  screen.getByRole('button', { name: 'Duyệt' })
  expect(screen.getByRole('article').textContent).toContain('Chờ duyệt')
  expect(screen.getByRole('article').textContent).toContain('Người yêu cầu')
})

test('switching to another request and back does not unlock the first one', async () => {
  const { request, answer } = server()
  const { rerender } = render(card({ onApprove: request, onReject: vi.fn() }))
  await userEvent.click(approve())
  rerender(card({ requestId: 'r2', onApprove: request, onReject: vi.fn() }))
  rerender(card({ onApprove: request, onReject: vi.fn() }))
  expect(locked(approve(), reject())).toEqual([true, true])
  rerender(card({ requestId: 'r2', onApprove: request, onReject: vi.fn() }))
  await answer() // accepted while another request is on screen
  rerender(card({ onApprove: request, onReject: vi.fn() }))
  expect(locked(approve(), reject())).toEqual([true, true])
  await userEvent.click(approve())
  expect(request).toHaveBeenCalledTimes(1)
})

test('a request that is pending again after a decision can be decided again', async () => {
  const { request, answer } = server()
  const props = { onApprove: request, onReject: vi.fn() }
  const { rerender } = render(card(props))
  await userEvent.click(approve())
  await answer()
  rerender(card({ ...props, status: 'approved' }))
  rerender(card(props))
  expect(locked(approve(), reject())).toEqual([false, false])
  expect(approve().textContent).toBe('Approve')
})

test('a Server Action that redirects has accepted', async () => {
  const onApprove = vi.fn(() => Promise.reject(Object.assign(new Error('NEXT_REDIRECT'), { digest: 'NEXT_REDIRECT;push;/done;307;' })))
  render(card({ onApprove }))
  await userEvent.click(approve())
  expect(screen.queryByRole('alert')).toBeNull()
  expect(locked(approve())).toEqual([true])
})

test('an answer that is neither a message nor nothing is shown as a failure', async () => {
  for (const answer of [{ ok: true }, false, '']) {
    const { unmount } = render(card({ onApprove: async () => answer as unknown as string }))
    await userEvent.click(approve())
    expect(screen.getByRole('alert').textContent).toBe('Could not send the decision. Check your connection and try again.')
    unmount()
  }
})

test('the second click of a double click does not decide the next request of a queue', async () => {
  const onApprove = vi.fn(async () => {})
  const { rerender } = render(card({ onApprove }))
  rerender(card({ requestId: 'r2', onApprove }))
  fireEvent.click(approve(), { detail: 2 })
  expect(onApprove).not.toHaveBeenCalled()
})

test('a held Enter does not repeat the approval', () => {
  render(card({ onApprove: vi.fn() }))
  expect(fireEvent.keyDown(approve(), { key: 'Enter' })).toBe(true)
  expect(fireEvent.keyDown(approve(), { key: 'Enter', repeat: true })).toBe(false)
})
