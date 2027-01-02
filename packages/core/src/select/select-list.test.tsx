import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef } from 'react'
import { expect, test, vi } from 'vitest'
import { Select } from './select.tsx'

const options = [
  { label: 'Everyday', options: [{ value: 'fast', label: 'Fast', description: 'Short answers', meta: '8k' }, { value: 'balanced', label: 'Balanced' }] },
  { value: 'deep', label: 'Deep', meta: '128k' },
  { value: 'old', label: 'Old', disabled: true },
]
const opened = async () => {
  await userEvent.click(screen.getByRole('combobox', { name: 'Model' }))
  return screen.findByRole('listbox')
}

test('is a button with the name of the label, and its ref goes to that button', () => {
  const ref = createRef<HTMLButtonElement>()
  const { container } = render(<Select label="Model" options={options} ref={ref} className="mine" error="Choose one." />)
  const button = screen.getByRole('combobox', { name: 'Model', description: 'Choose one.' })
  expect([ref.current, button.tagName, button.textContent, button.getAttribute('aria-invalid')]).toEqual([button, 'BUTTON', 'Choose', 'true'])
  expect((container.firstElementChild as HTMLElement).className.split(' ').at(-1)).toBe('mine')
})

test('a choice closes the list, is shown with its fact, goes with the form and gives the focus back', async () => {
  const onValueChange = vi.fn()
  const { container } = render(<form><Select label="Model" name="model" options={options} defaultValue="balanced" onValueChange={onValueChange} /></form>)
  const sent = () => new FormData(container.querySelector('form')!).get('model')
  expect(sent()).toBe('balanced')
  await opened()
  expect(screen.getByRole('group', { name: 'Everyday' })).toBeTruthy()
  expect(screen.getAllByRole('option').map((option) => option.getAttribute('aria-selected'))).toEqual(['false', 'true', 'false', 'false'])
  await userEvent.click(screen.getByRole('option', { name: /^Deep/ }))
  await waitFor(() => expect(screen.queryByRole('listbox')).toBe(null))
  const button = screen.getByRole('combobox')
  expect([onValueChange.mock.calls, button.textContent, sent(), document.activeElement]).toEqual([[['deep']], 'Deep128k', 'deep', button])
})

test('Escape changes nothing, and a row that is off cannot be chosen', async () => {
  const onValueChange = vi.fn()
  render(<Select label="Model" options={options} onValueChange={onValueChange} />)
  await opened()
  await userEvent.click(screen.getByRole('option', { name: 'Old' }))
  expect(screen.queryByRole('listbox')).toBeTruthy()
  await userEvent.keyboard('{Escape}')
  await waitFor(() => expect(screen.queryByRole('listbox')).toBe(null))
  expect(onValueChange).not.toHaveBeenCalled()
})

test('a value from outside stays until the project changes it', async () => {
  const { rerender } = render(<Select label="Model" options={options} value="fast" />)
  await opened()
  await userEvent.click(screen.getByRole('option', { name: 'Balanced' }))
  expect(screen.getByRole('combobox', { hidden: true }).textContent).toBe('Fast8k')
  rerender(<Select label="Model" options={options} value="balanced" />)
  expect(screen.getByRole('combobox', { hidden: true }).textContent).toBe('Balanced')
  rerender(<Select label="Model" options={options} value={null} placeholder="Pick a model" />)
  expect(screen.getByRole('combobox', { hidden: true }).textContent).toBe('Pick a model')
})
