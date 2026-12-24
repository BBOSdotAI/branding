import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { Skeleton } from './skeleton.tsx'

test('is a status that says what loads, with three bars unless told otherwise', () => {
  render(<><Skeleton label="Loading tasks" /><Skeleton label="Loading agents" lines={5} /></>)
  const [tasks, agents] = screen.getAllByRole('status')
  expect(tasks!.textContent).toBe('Loading tasks')
  expect([tasks!.querySelectorAll('div').length, agents!.querySelectorAll('div').length]).toEqual([3, 5])
})

test('the label is required by the type', () => {
  // @ts-expect-error label is missing
  void <Skeleton />
})
