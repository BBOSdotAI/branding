import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef } from 'react'
import { expect, test } from 'vitest'
import { Input } from './input.tsx'

test('native props and ref reach the input, class and style the outer element', async () => {
  const ref = createRef<HTMLInputElement>()
  const { container } = render(<Input label="Email" type="email" name="email" required ref={ref} className="mine" style={{ maxWidth: 200 }} />)
  const input = screen.getByRole<HTMLInputElement>('textbox', { name: 'Email' })
  expect(ref.current).toBe(input)
  expect([input.type, input.name, input.required]).toEqual(['email', 'email', true])
  await userEvent.type(input, 'ann@example.com')
  expect(input.value).toBe('ann@example.com')
  const root = container.firstElementChild as HTMLElement
  expect(root.className.split(' ').at(-1)).toBe('mine')
  expect(root.style.maxWidth).toBe('200px')
  expect(input.classList.contains('mine')).toBe(false)
  expect(input.getAttribute('style')).toBe(null)
})

test('an error makes it invalid and keeps the given description', () => {
  render(<><p id="form-error">Sign in failed.</p><Input label="Email" error="Not an email." aria-describedby="form-error" /></>)
  const input = screen.getByRole('textbox')
  expect(input.getAttribute('aria-invalid')).toBe('true')
  const ids = input.getAttribute('aria-describedby')!.split(' ')
  expect(ids.map((id) => document.getElementById(id)?.textContent)).toEqual(['Not an email.', 'Sign in failed.'])
})

test('a label is required by the type', () => {
  // @ts-expect-error label is missing
  void <Input />
  // @ts-expect-error a label that may be undefined is not a label
  void <Input label={undefined as string | undefined} />
})
