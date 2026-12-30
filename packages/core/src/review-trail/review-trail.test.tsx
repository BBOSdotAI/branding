import { act, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'
import type { Revision } from '../run-types.ts'
import { ReviewTrail, type ReviewTrailProps } from './review-trail.tsx'

const author = { kind: 'agent', name: 'Content Agent' } as const
const by = { kind: 'person', name: 'Lan Tran' } as const
const FIRST: Revision = { id: 'a', version: 1, at: '14:08', author, summary: 'First draft', decision: { by, at: '14:12', result: 'rejected', reason: 'Two prices have ended.' } }
const SECOND: Revision = { id: 'b', version: 2, at: '14:15', author, summary: 'Took the prices out' }
const trail = (props: Partial<ReviewTrailProps> = {}) => <ReviewTrail label="Posts for week 52" revisions={[FIRST, SECOND]} {...props} />
const rows = () => screen.getAllByRole('listitem')

test('tells who made each version, what was decided, and which reason the next one answers', () => {
  render(trail())
  screen.getByRole('group', { name: 'Posts for week 52' })
  expect(rows().map((row) => row.textContent)).toEqual([
    'Version 1CContent Agent14:08First draftSent backLLan Tran14:12ReasonTwo prices have ended.',
    'Version 2CContent Agent14:15Took the prices outAnswers the reason for version 1Approval required',
  ])
  expect(screen.queryByRole('button')).toBeNull()
})

test('decides the last version only, once, and stays locked until it changes', async () => {
  const onApprove = vi.fn(async () => {})
  const { rerender } = render(trail({ onApprove, onReject: vi.fn() }))
  const button = within(rows()[1]!).getByRole('button', { name: 'Approve' })
  act(() => { button.click(); button.click() })
  await waitFor(() => expect(button.getAttribute('aria-disabled')).toBe('true'))
  expect(onApprove.mock.calls).toEqual([['b']])
  expect(document.getElementById(button.getAttribute('aria-describedby')!)?.textContent).toBe('Version 2')
  rerender(trail({ onApprove, revisions: [FIRST, { ...SECOND, decision: { by, at: '14:20', result: 'approved' } }] }))
  expect(screen.queryByRole('button')).toBeNull()
  expect(screen.getByRole('status').textContent).toBe('ApprovedLLan Tran14:20')
})

test('sending back needs a reason, and carries the version the person was looking at', async () => {
  const onReject = vi.fn(async () => 'There is a newer version.')
  const { rerender } = render(trail({ onReject }))
  await userEvent.click(screen.getByRole('button', { name: 'Reject' }))
  await userEvent.click(screen.getByRole('button', { name: 'Reject request' }))
  expect(onReject).not.toHaveBeenCalled()
  await userEvent.type(screen.getByRole('textbox', { name: 'Reason' }), 'Too long')
  await userEvent.click(screen.getByRole('button', { name: 'Reject request' }))
  expect(onReject.mock.calls).toEqual([['b', 'Too long']])
  expect((await screen.findByRole('alert')).textContent).toBe('There is a newer version.')
  rerender(trail({ onReject, revisions: [FIRST, SECOND, { ...SECOND, id: 'c', version: 3 }] }))
  expect(rows()[1]!.textContent).toContain('Replaced before a decision')
  expect(within(rows()[1]!).queryByRole('button')).toBeNull()
})

test('says that there is no version yet, in the words of the project', () => {
  render(trail({ revisions: [], labels: { empty: 'Chưa có bản nào' } }))
  expect(screen.getByRole('group', { name: 'Posts for week 52' }).textContent).toBe('Chưa có bản nào')
})
