import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { Pattern, type PatternName } from './pattern.tsx'

const names: PatternName[] = ['matrix', 'field', 'dither', 'orbital', 'radial', 'cluster']
const drawing = (name: PatternName) => [...render(<Pattern name={name} />).container.querySelectorAll('path')].map((path) => path.getAttribute('d')).join('')

test('six drawings, no two the same', () => {
  const drawings = names.map(drawing)
  expect(drawings.every((d) => d.startsWith('M'))).toBe(true)
  expect(new Set(drawings).size).toBe(6)
})

test('decoration that a screen reader does not see, in the colour of the text', () => {
  const { container } = render(<Pattern name="orbital" />)
  expect(container.firstElementChild?.getAttribute('aria-hidden')).toBe('true')
  expect(container.querySelector('svg')?.getAttribute('fill')).toBe('currentColor')
  expect(screen.queryByRole('img')).toBeNull()
})

test('takes the props of its element', () => {
  const { container } = render(<Pattern name="matrix" className="mine" style={{ width: 240 }} hidden />)
  const element = container.firstElementChild as HTMLElement
  expect([element.hidden, element.classList.contains('mine'), element.style.width]).toEqual([true, true, '240px'])
})
