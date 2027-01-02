import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'
import { Slider } from './slider.tsx'

test('is named by its label, and the keys change it within its ends', async () => {
  const onValueChange = vi.fn()
  render(<Slider label="Retries" defaultValue={4} max={5} format={(value) => `${value} times`} onValueChange={onValueChange} />)
  const slider = screen.getByRole('slider', { name: 'Retries' })
  expect([slider.getAttribute('aria-valuenow'), slider.getAttribute('aria-valuetext')]).toEqual(['4', '4 times'])
  expect(screen.getByRole('status').textContent).toBe('4 times')
  await userEvent.tab()
  await userEvent.keyboard('{ArrowRight}{ArrowRight}{Home}')
  expect(onValueChange.mock.calls).toEqual([[5], [0]])
})

test('starts at min without a value', () => {
  render(<Slider label="Size" min={10} />)
  expect(screen.getByRole('slider').getAttribute('aria-valuenow')).toBe('10')
})

test('a range has two thumbs with their own names', async () => {
  const onValueChange = vi.fn()
  render(<Slider label="Budget" defaultValue={[20, 65]} onValueChange={onValueChange} />)
  expect(screen.getByRole('status').textContent).toBe('20 – 65')
  screen.getByRole('slider', { name: 'Maximum' }).focus()
  await userEvent.keyboard('{ArrowLeft}')
  expect(onValueChange.mock.calls).toEqual([[[20, 64]]])
  expect(screen.getByRole('slider', { name: 'Minimum' })).toBeTruthy()
})

test('sends its value with the form, and disabled cannot be changed', () => {
  const { container } = render(<form><Slider label="Size" name="size" defaultValue={30} className="mine" /><Slider label="Off" disabled /></form>)
  expect(Object.fromEntries(new FormData(container.querySelector('form')!))).toEqual({ size: '30' })
  expect(screen.getByRole<HTMLInputElement>('slider', { name: 'Off' }).disabled).toBe(true)
  expect(container.querySelector('.mine')!.contains(screen.getByRole('slider', { name: 'Size' }))).toBe(true)
})
