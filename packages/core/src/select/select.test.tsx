import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef } from 'react'
import { expect, test } from 'vitest'
import { Select } from './select.tsx'

test('is the select of the browser: named by the label, and the choice goes with the form', async () => {
  const ref = createRef<HTMLSelectElement>()
  render(
    <form aria-label="f">
      <Select label="Priority" name="priority" defaultValue="P2" ref={ref}><option>P1</option><option>P2</option></Select>
    </form>,
  )
  const select = screen.getByRole('combobox', { name: 'Priority' })
  expect(ref.current).toBe(select)
  expect(select.tagName).toBe('SELECT')
  await userEvent.selectOptions(select, 'P1')
  expect(new FormData(screen.getByRole<HTMLFormElement>('form')).get('priority')).toBe('P1')
})

test('an error makes it invalid and is its description', () => {
  render(<Select label="Priority" error="Choose one."><option value="">-</option></Select>)
  const select = screen.getByRole('combobox')
  expect(select.getAttribute('aria-invalid')).toBe('true')
  expect(document.getElementById(select.getAttribute('aria-describedby')!)?.textContent).toBe('Choose one.')
})
