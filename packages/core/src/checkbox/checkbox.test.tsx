import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef } from 'react'
import { expect, test } from 'vitest'
import { Checkbox } from './checkbox.tsx'

test('a press on the text ticks it, and the form sends it', async () => {
  render(<form aria-label="f"><Checkbox label="Notify the owner" name="notify" /></form>)
  const box = screen.getByRole<HTMLInputElement>('checkbox', { name: 'Notify the owner' })
  await userEvent.click(screen.getByText('Notify the owner'))
  expect(box.checked).toBe(true)
  expect(new FormData(screen.getByRole<HTMLFormElement>('form')).get('notify')).toBe('on')
})

test('native props and ref reach the input, class, style and hidden the label', () => {
  const ref = createRef<HTMLInputElement>()
  const { container } = render(<Checkbox label="Notify" ref={ref} required defaultChecked className="mine" style={{ maxWidth: 200 }} hidden />)
  const input = container.querySelector('input')!
  expect(ref.current).toBe(input)
  expect([input.type, input.required, input.checked]).toEqual(['checkbox', true, true])
  const root = container.firstElementChild as HTMLElement
  expect(root.tagName).toBe('LABEL')
  expect(root.className.split(' ').at(-1)).toBe('mine')
  expect([root.style.maxWidth, root.hidden, input.hidden]).toEqual(['200px', true, false])
})

test('disabled cannot be ticked', async () => {
  render(<Checkbox label="Notify" disabled />)
  await userEvent.click(screen.getByText('Notify'))
  expect(screen.getByRole<HTMLInputElement>('checkbox').checked).toBe(false)
})

test('the type and the label cannot be left to chance', () => {
  // @ts-expect-error label is missing
  void <Checkbox />
  // @ts-expect-error it is always a checkbox
  void <Checkbox label="Notify" type="text" />
})
