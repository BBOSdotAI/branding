import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { UsageMeter, type UsageMeterProps } from './usage-meter.tsx'

const PARTS = [{ label: 'Instructions', tokens: 8200 }, { label: 'Messages', tokens: 40_000 }]
const meter = (props: Partial<UsageMeterProps> = {}) => <UsageMeter title="Context" parts={PARTS} limit={200_000} {...props} />
const facts = () => [...document.querySelectorAll('dt, dd')].map((part) => part.textContent)

test('says how much is used, by what, what is left and the cost', () => {
  render(meter({ cost: { amount: 1.5, currency: 'USD' } }))
  const bar = screen.getByRole('meter', { name: 'Context' })
  expect(['aria-valuenow', 'aria-valuemax', 'aria-valuetext'].map((name) => bar.getAttribute(name))).toEqual(['48200', '200000', '48,200 / 200,000 tokens'])
  expect(facts()).toEqual(['Instructions', '8,200', 'Messages', '40,000', 'Left', '151,800', 'Cost', '$1.50'])
})

test('one unknown part makes the sum unknown, not smaller', () => {
  render(meter({ parts: [...PARTS, { label: 'Files', tokens: null }], cost: { amount: null, currency: 'USD' } }))
  expect(screen.queryByRole('meter')).toBeNull()
  screen.getByText('n/a / 200,000 tokens')
  expect(facts().slice(4)).toEqual(['Files', 'n/a', 'Left', 'n/a', 'Cost', 'n/a'])
})

test('without a known limit it does not guess what is left', () => {
  render(meter({ limit: null }))
  expect(screen.queryByRole('meter')).toBeNull()
  screen.getByText('48,200 / n/a tokens')
  expect(facts().slice(-2)).toEqual(['Left', 'n/a'])
})

test('over the limit it says by how much, and the bar stays full', () => {
  render(meter({ limit: 40_000 }))
  expect(facts().slice(-2)).toEqual(['Over the limit by', '8,200'])
  expect(screen.getByRole('meter').getAttribute('aria-valuenow')).toBe('40000')
})

test('a cost under a cent is not rounded to nothing, and 0 is a known number', () => {
  const { rerender } = render(meter({ cost: { amount: 0.0042, currency: 'USD' } }))
  expect(facts().at(-1)).toBe('$0.0042')
  rerender(meter({ parts: [{ label: 'Messages', tokens: 0 }], cost: { amount: 0, currency: 'USD' } }))
  expect(facts()).toEqual(['Messages', '0', 'Left', '200,000', 'Cost', '$0.00'])
})

test('writes numbers and words the way of the project', () => {
  render(meter({ locale: 'vi', labels: { left: 'Còn lại' }, cost: { amount: 12_500, currency: 'VND' } }))
  expect(facts().slice(4).map((part) => part!.replace(/\s/g, ' '))).toEqual(['Còn lại', '151.800', 'Cost', '12.500 ₫'])
})
