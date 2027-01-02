import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'
import { pageNumbers } from './page-numbers.ts'
import { Pagination } from './pagination.tsx'

test.each([
  [1, 1, '1'],
  [3, 7, '1 2 3 4 5 6 7'],
  [4, 8, '1 2 3 4 5 … 8'],
  [5, 9, '1 … 4 5 6 … 9'],
  [5, 8, '1 … 4 5 6 7 8'],
  [24, 24, '1 … 20 21 22 23 24'],
])('page %s of %s shows %s', (page, count, shown) => {
  expect(pageNumbers(page, count).map((number) => number ?? '…').join(' ')).toBe(shown)
})

test('goes to a page, the one before and the one after', async () => {
  const onPageChange = vi.fn()
  render(<Pagination page={2} count={5} onPageChange={onPageChange} className="mine" />)
  for (const name of ['Previous page', 'Next page', 'Page 5']) await userEvent.click(screen.getByRole('button', { name }))
  expect(onPageChange.mock.calls).toEqual([[1], [3], [5]])
  expect(screen.getByRole('button', { current: 'page' }).textContent).toBe('2')
  expect(screen.getByRole('navigation', { name: 'Pagination' }).className.split(' ').at(-1)).toBe('mine')
})

test('the arrows stop at the ends, and the words can be in another language', () => {
  const words = { label: 'Trang', pageLabel: 'Trang', previousLabel: 'Trang trước', nextLabel: 'Trang sau' }
  const { rerender } = render(<Pagination page={1} count={2} onPageChange={() => {}} {...words} />)
  const off = () => ['Trang trước', 'Trang sau'].map((name) => screen.getByRole<HTMLButtonElement>('button', { name }).disabled)
  expect(off()).toEqual([true, false])
  rerender(<Pagination page={2} count={2} onPageChange={() => {}} {...words} />)
  expect(off()).toEqual([false, true])
})
