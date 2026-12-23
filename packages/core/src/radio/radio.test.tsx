import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'
import { Radio } from './radio.tsx'

test('one of a name is chosen, with a press or with the arrow keys', async () => {
  render(
    <form aria-label="f">
      <Radio label="My tasks" name="scope" value="mine" defaultChecked />
      <Radio label="Whole team" name="scope" value="team" />
    </form>,
  )
  const chosen = () => new FormData(screen.getByRole<HTMLFormElement>('form')).get('scope')
  await userEvent.click(screen.getByText('Whole team'))
  expect(chosen()).toBe('team')
  expect(screen.getByRole<HTMLInputElement>('radio', { name: 'My tasks' }).checked).toBe(false)
  await userEvent.keyboard('{ArrowUp}')
  expect(chosen()).toBe('mine')
})

test('a name is required by the type: without it a radio is never exclusive', () => {
  // @ts-expect-error name is missing
  void <Radio label="My tasks" />
})
