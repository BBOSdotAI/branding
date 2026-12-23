import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'
import { Field, type FieldProps } from './field.tsx'

const field = (props: Omit<FieldProps, 'children' | 'label'> = {}, label = 'Colour') => (
  <Field label={label} {...props}>{(control) => <input {...control} />}</Field>
)
/** The texts the screen reader reads after the name, in order. */
const description = (control: HTMLElement) =>
  control.getAttribute('aria-describedby')?.split(' ').map((id) => document.getElementById(id)?.textContent)

test('the label names the control, and a press on it focuses the control', async () => {
  render(field())
  await userEvent.click(screen.getByText('Colour'))
  expect(document.activeElement).toBe(screen.getByRole('textbox', { name: 'Colour' }))
})

test('without messages there is no description and nothing is invalid', () => {
  for (const nothing of [undefined, null, '', false, true, [], [false, '']]) {
    const { container, unmount } = render(field({ hint: nothing, error: nothing }))
    const control = screen.getByRole('textbox')
    expect([control.hasAttribute('aria-describedby'), control.hasAttribute('aria-invalid')]).toEqual([false, false])
    expect(container.firstElementChild?.children.length).toBe(2)
    unmount()
  }
})

test('a message can be a list, and stays inside the element the control points to', () => {
  render(field({ error: <ul><li>Too short.</li><li>No digit.</li></ul> }))
  expect(description(screen.getByRole('textbox'))).toEqual(['Too short.No digit.'])
})

test('the error makes the control invalid and is read before the hint and the given description', () => {
  render(<><p id="form-error">Sign in failed.</p>{field({ error: 'Too long.', hint: 'Keep it short.', 'aria-describedby': 'form-error' })}</>)
  const control = screen.getByRole('textbox')
  expect(control.getAttribute('aria-invalid')).toBe('true')
  expect(description(control)).toEqual(['Too long.', 'Keep it short.', 'Sign in failed.'])
})

test('without an error the given aria-invalid stays', () => {
  render(field({ 'aria-invalid': 'spelling' }))
  expect(screen.getByRole('textbox').getAttribute('aria-invalid')).toBe('spelling')
})

test('the id is the given one, or one of its own for every field', () => {
  render(<>{field({ id: 'colour', hint: 'Hex.' })}{field({}, 'Size')}{field({}, 'Name')}</>)
  const [colour, size, name] = screen.getAllByRole('textbox') as [HTMLElement, HTMLElement, HTMLElement]
  expect(colour.id).toBe('colour')
  expect(description(colour)).toEqual(['Hex.'])
  expect(size.id).toBeTruthy()
  expect(size.id).not.toBe(name.id)
})

test('the class, the style and hidden go to the outer element', () => {
  const { container } = render(field({ className: 'mine', style: { maxWidth: 200 }, hidden: true }))
  const root = container.firstElementChild as HTMLElement
  expect(root.className.split(' ').at(-1)).toBe('mine')
  expect(root.style.maxWidth).toBe('200px')
  expect(root.hidden).toBe(true)
})
