import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'
import { SegmentedControl } from './segmented-control.tsx'

const options = [{ value: 'board', label: 'Board' }, { value: 'list', label: 'List' }, { value: 'timeline', label: 'Timeline', disabled: true }]

test('is a radio group where the first choice is chosen, and the arrow keys move the choice', async () => {
  const onValueChange = vi.fn()
  render(<SegmentedControl label="View" options={options} onValueChange={onValueChange} />)
  expect(screen.getByRole('radiogroup', { name: 'View' })).toBeTruthy()
  expect(screen.getByRole<HTMLInputElement>('radio', { name: 'Board' }).checked).toBe(true)
  await userEvent.tab()
  await userEvent.keyboard('{ArrowRight}')
  expect(onValueChange.mock.calls).toEqual([['list']])
  expect(screen.getByRole<HTMLInputElement>('radio', { name: 'List' }).checked).toBe(true)
  await userEvent.click(screen.getByText('Timeline'))
  expect(onValueChange).toHaveBeenCalledTimes(1)
})

test('a value from outside stays until the project changes it', async () => {
  const { rerender } = render(<SegmentedControl label="View" options={options} value="list" />)
  await userEvent.click(screen.getByText('Board'))
  expect(screen.getByRole<HTMLInputElement>('radio', { name: 'List' }).checked).toBe(true)
  rerender(<SegmentedControl label="View" options={options} value="board" />)
  expect(screen.getByRole<HTMLInputElement>('radio', { name: 'Board' }).checked).toBe(true)
})

test('sends its value with the form, and keeps the names of choices with only an icon', () => {
  const { container } = render(<form><SegmentedControl label="View" name="view" options={options} defaultValue="list" iconOnly className="mine" /></form>)
  expect(Object.fromEntries(new FormData(container.querySelector('form')!))).toEqual({ view: 'list' })
  expect(screen.getByRole('radio', { name: 'Board' }).closest('label')!.title).toBe('Board')
  expect(screen.getByRole('radiogroup').className.split(' ').at(-1)).toBe('mine')
})
