import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef } from 'react'
import { expect, test, vi } from 'vitest'
import { Switch } from './switch.tsx'

test('is a switch by its role, and a press on the text or Space turns it', async () => {
  const onChange = vi.fn()
  render(<Switch label="Pause new runs" onChange={(event) => onChange(event.target.checked)} />)
  const control = screen.getByRole<HTMLInputElement>('switch', { name: 'Pause new runs' })
  await userEvent.click(screen.getByText('Pause new runs'))
  control.focus()
  await userEvent.keyboard(' ')
  expect(onChange.mock.calls).toEqual([[true], [false]])
})

test('native props and ref reach the input, class, style and hidden the label', () => {
  const ref = createRef<HTMLInputElement>()
  const { container } = render(<Switch label="Pause" name="pause" ref={ref} defaultChecked className="mine" style={{ maxWidth: 200 }} hidden />)
  const root = container.firstElementChild as HTMLElement
  expect(ref.current).toBe(container.querySelector('input'))
  expect([ref.current!.name, ref.current!.checked]).toEqual(['pause', true])
  expect([root.tagName, root.className.split(' ').at(-1), root.style.maxWidth, root.hidden]).toEqual(['LABEL', 'mine', '200px', true])
})

test('disabled cannot be turned', async () => {
  render(<Switch label="Pause" disabled />)
  await userEvent.click(screen.getByText('Pause'))
  expect(screen.getByRole<HTMLInputElement>('switch').checked).toBe(false)
})
