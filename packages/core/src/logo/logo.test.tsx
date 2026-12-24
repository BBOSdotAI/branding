import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { Logo } from './logo.tsx'

test('the word 88OS beside a mark that says nothing', () => {
  const { container } = render(<Logo data-testid="logo" />)
  expect(screen.getByTestId('logo').textContent).toBe('88OS')
  const mark = container.querySelector('svg')!
  expect([mark.getAttribute('aria-hidden'), mark.getAttribute('viewBox'), mark.getAttribute('fill')]).toEqual(['true', '0 0 64 64', 'currentColor'])
  expect(mark.querySelectorAll('path')).toHaveLength(7)
})

test('the mark alone still says 88OS', () => {
  render(<Logo markOnly data-testid="logo" />)
  expect(screen.getByTestId('logo').textContent).toBe('88OS')
  expect(screen.getByText('88OS').tagName).toBe('SPAN')
  expect(screen.getByText('88OS')).not.toBe(screen.getByTestId('logo'))
})

test('takes the props of its span', () => {
  render(<Logo data-testid="logo" className="mine" style={{ fontSize: 48 }} hidden />)
  const logo = screen.getByTestId('logo')
  expect([logo.hidden, logo.classList.contains('mine'), logo.style.fontSize]).toEqual([true, true, '48px'])
})
