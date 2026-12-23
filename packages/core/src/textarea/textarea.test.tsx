import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef } from 'react'
import { expect, test } from 'vitest'
import { Textarea } from './textarea.tsx'

test('is named by the label, keeps the lines typed and sends them with the form', async () => {
  const ref = createRef<HTMLTextAreaElement>()
  render(<form aria-label="f"><Textarea label="Reason" name="reason" hint="One case per line." ref={ref} /></form>)
  const area = screen.getByRole('textbox', { name: 'Reason' })
  expect(ref.current).toBe(area)
  await userEvent.type(area, 'No test{Enter}No docs')
  expect(new FormData(screen.getByRole<HTMLFormElement>('form')).get('reason')).toBe('No test\nNo docs')
  expect(document.getElementById(area.getAttribute('aria-describedby')!)?.textContent).toBe('One case per line.')
})

test('an error makes it invalid', () => {
  render(<Textarea label="Reason" error="Say why." />)
  expect(screen.getByRole('textbox').getAttribute('aria-invalid')).toBe('true')
})
