import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { ResponseRenderer, type ResponseBlock } from './response-renderer.tsx'
import { safeHref } from './safe-href.ts'

const BLOCKS: ResponseBlock[] = [
  { id: 'a', type: 'text', text: 'Three orders have no owner.' },
  { id: 'b', type: 'code', code: 'SELECT 1', language: 'sql' },
  { id: 'c', type: 'quote', text: 'Every order has an owner.', source: 'Handbook', href: 'https://example.com/handbook' },
  { id: 'd', type: 'artifact', name: 'orders.csv', author: 'Research Agent', version: 1, href: '/files/orders' },
]
const live = () => document.querySelector('[aria-live]')!

test('shows each kind of block', () => {
  render(<ResponseRenderer blocks={BLOCKS} />)
  screen.getByText('Three orders have no owner.')
  expect(screen.getByRole('region', { name: 'Code sql' }).textContent).toBe('SELECT 1')
  expect(screen.getByRole('link', { name: 'Handbook' }).getAttribute('href')).toBe('https://example.com/handbook')
  expect(screen.getByRole('link', { name: /orders\.csv/ }).getAttribute('href')).toBe('/files/orders')
})

test('a block is announced when it is finished, not while it grows', () => {
  const { rerender } = render(<ResponseRenderer streaming blocks={[{ id: 'a', type: 'text', text: 'Three' }]} />)
  expect([live().textContent, screen.getByText('Three').closest('[aria-live]')]).toEqual(['', null])
  rerender(<ResponseRenderer streaming blocks={[BLOCKS[0]!, { id: 'b', type: 'text', text: 'Next' }]} />)
  expect(live().textContent).toBe('Three orders have no owner.')
  rerender(<ResponseRenderer blocks={[BLOCKS[0]!, { id: 'b', type: 'text', text: 'Next one.' }]} />)
  expect(live().textContent).toBe('Three orders have no owner.Next one.')
})

test('text of the model stays text', () => {
  const html = '<img src=x onerror=alert(1)>'
  const { container } = render(<ResponseRenderer blocks={[{ id: 'a', type: 'text', text: html }, { id: 'b', type: 'code', code: html }, { id: 'c', type: 'quote', text: html, source: html }]} />)
  expect(container.querySelector('img')).toBeNull()
  expect(container.textContent).toBe(html.repeat(4))
})

test('an address that is not of the web is not a link', () => {
  render(<ResponseRenderer blocks={[{ id: 'c', type: 'quote', text: 'x', source: 'Click me', href: 'javascript:alert(1)' }, { id: 'd', type: 'artifact', name: 'bad.csv', author: 'a', version: 1, href: 'data:text/html,x' }]} />)
  expect(screen.queryByRole('link')).toBeNull()
  screen.getByText('Click me')
  screen.getByText('bad.csv · a · Version 1')
})

test.each([
  ['https://a.b/c', true], ['/files/1', true], ['#top', true], ['files/1', true], [' JavaScript:alert(1)', false], ['java\nscript:alert(1)', false],
  ['data:text/html,x', false], ['vbscript:x', false], ['file:///etc/passwd', false], ['', false],
])('safeHref %s: %s', (href, safe) => {
  expect(safeHref(href)).toBe(safe ? href : undefined)
})

test('waits, is empty, and keeps what arrived when the answer stops', () => {
  const { rerender } = render(<ResponseRenderer streaming blocks={[]} />)
  expect(screen.getByRole('status').textContent).toBe('Waiting for the answer')
  rerender(<ResponseRenderer blocks={[]} labels={{ empty: 'Chưa có câu trả lời' }} />)
  screen.getByText('Chưa có câu trả lời')
  rerender(<ResponseRenderer blocks={BLOCKS.slice(0, 1)} error="The model stopped." />)
  expect(screen.getByRole('alert').textContent).toBe('The model stopped.')
  screen.getByText('Three orders have no owner.')
})
