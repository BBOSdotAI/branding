import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'
import { ApprovalCard, type ApprovalCardProps } from './approval-card.tsx'

const card = (props: Partial<ApprovalCardProps> = {}) => (
  <ApprovalCard requestId="r1" revision={7} action="Publish 12 posts" requestedBy="Publish Agent" permission="Post to Facebook" expires="24 Dec 17:00" {...props} />
)
const reject = () => screen.getByRole('button', { name: /^Reject(ing)?$/ })
const reason = () => screen.getByRole<HTMLTextAreaElement>('textbox', { name: 'Reason' })
const submit = () => screen.getByRole('button', { name: 'Reject request' })

test('a rejection needs a reason, trimmed, and carries the revision the person was looking at', async () => {
  const onReject = vi.fn(async () => {})
  const { rerender } = render(card({ onReject }))
  await userEvent.click(reject())
  await userEvent.click(submit())
  await userEvent.type(reason(), '   ')
  await userEvent.click(submit())
  expect(onReject).not.toHaveBeenCalled()
  rerender(card({ onReject, revision: 8 })) // the request changes while the person types
  await userEvent.type(reason(), ' Not now. ')
  await userEvent.click(submit())
  expect(onReject.mock.calls).toEqual([['r1', 7, 'Not now.']])
  await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
})

test('keeps a typed reason after Cancel, and gives the focus back', async () => {
  render(card({ onReject: vi.fn() }))
  await userEvent.click(reject())
  await userEvent.type(reason(), 'Too early')
  await userEvent.click(screen.getByRole('button', { name: 'Cancel' }))
  await waitFor(() => expect(document.activeElement).toBe(reject()))
  await userEvent.click(reject())
  expect(reason().value).toBe('Too early')
})

test('the reason form does not submit a form around the card', async () => {
  const onSubmit = vi.fn((event) => event.preventDefault())
  render(<form onSubmit={onSubmit}>{card({ onReject: vi.fn(async () => {}) })}</form>)
  await userEvent.click(reject())
  await userEvent.type(reason(), 'No')
  await userEvent.click(submit())
  expect(onSubmit).not.toHaveBeenCalled()
})

test('a reject dialog whose buttons went away stays closed, and the typed reason is kept', async () => {
  const onReject = vi.fn()
  const { rerender } = render(card({ onReject }))
  await userEvent.click(reject())
  await userEvent.type(reason(), 'Too early')
  rerender(card({ revision: 8 })) // the prepared work of the new revision is loading
  rerender(card({ revision: 8, onReject }))
  expect(screen.queryByRole('dialog')).toBeNull()
  await userEvent.click(reject())
  expect(reason().value).toBe('Too early')
})
