import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'
import { Combobox } from './combobox.tsx'

const options = [{ value: 'lan', label: 'Lan Tran' }, { value: 'minh', label: 'Minh Le' }, { value: 'publish', label: 'Publish Agent' }, { value: 'old', label: 'Old Agent', disabled: true }]
const shown = () => screen.queryAllByRole('option').map((option) => option.textContent)

test('finds an option by its text, chooses it and sends its value with the form', async () => {
  const onValueChange = vi.fn()
  const { container } = render(<form><Combobox label="Owner" hint="A person or an agent." name="owner" options={options} onValueChange={onValueChange} /></form>)
  const input = screen.getByRole<HTMLInputElement>('combobox', { name: 'Owner', description: 'A person or an agent.' })
  await userEvent.type(input, 'agent')
  expect(shown()).toEqual(['Publish Agent', 'Old Agent'])
  await userEvent.keyboard('{Enter}')
  expect([input.value, onValueChange.mock.calls.map(([value]) => value)]).toEqual(['Publish Agent', ['publish']])
  expect(new FormData(container.querySelector('form')!).get('owner')).toBe('publish')
})

test('says when nothing is found', async () => {
  render(<Combobox label="Owner" options={options} emptyLabel="Nobody." />)
  await userEvent.type(screen.getByRole('combobox'), 'xyz')
  expect(shown()).toEqual([])
  expect(screen.getByText('Nobody.')).toBeTruthy()
})

test('shows the label of the value at the start, and the button opens the whole list', async () => {
  render(<Combobox label="Owner" options={options} defaultValue="minh" />)
  expect(screen.getByRole<HTMLInputElement>('combobox').value).toBe('Minh Le')
  await userEvent.click(screen.getByRole('button', { name: 'Show the list' }))
  expect(await screen.findAllByRole('option')).toHaveLength(4)
  expect(screen.getByRole('option', { selected: true }).textContent).toBe('Minh Le')
})

test('with multiple each choice is a chip that can be removed', async () => {
  const onValueChange = vi.fn()
  render(<Combobox multiple label="People" options={options} defaultValue={['lan', 'minh']} onValueChange={(value) => onValueChange(value)} />)
  await userEvent.click(screen.getByRole('button', { name: 'Remove Lan Tran' }))
  await userEvent.type(screen.getByRole('combobox'), 'pub{Enter}')
  expect(onValueChange.mock.calls).toEqual([[['minh']], [['minh', 'publish']]])
})

test('an error makes it invalid, and class, style and hidden go to the outer element', () => {
  const { container } = render(<Combobox label="Owner" options={options} error="Choose one." className="mine" style={{ maxWidth: 200 }} disabled />)
  const input = screen.getByRole<HTMLInputElement>('combobox', { description: 'Choose one.' })
  expect([input.getAttribute('aria-invalid'), input.disabled]).toEqual(['true', true])
  const root = container.firstElementChild as HTMLElement
  expect([root.className.split(' ').at(-1), root.style.maxWidth]).toEqual(['mine', '200px'])
})
