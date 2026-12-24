import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { EmptyState } from './empty-state.tsx'

test('says what happened and offers the action', () => {
  render(<EmptyState role="alert" title="Tasks did not load" action={<button>Try again</button>}>Your data is safe.</EmptyState>)
  const alert = screen.getByRole('alert')
  screen.getByRole('heading', { level: 3, name: 'Tasks did not load' })
  expect(alert.textContent).toBe('Tasks did not loadYour data is safe.Try again')
})

test('has only a heading when nothing else is given, at the level asked for', () => {
  const { container } = render(<EmptyState title="No tasks" titleAs="h2" action={false} />)
  screen.getByRole('heading', { level: 2 })
  expect(container.firstElementChild!.children.length).toBe(1)
})

test('the title is required by the type', () => {
  // @ts-expect-error title is missing
  void <EmptyState />
})
