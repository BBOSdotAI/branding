import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { SectionTitle } from './section-title.tsx'

test('an eyebrow and a heading, without a pattern', () => {
  const { container } = render(<SectionTitle eyebrow="Part 2" title="One agent runs the team" />)
  expect(screen.getByRole('heading', { level: 2 }).textContent).toBe('One agent runs the team')
  expect(screen.getByText('Part 2').tagName).toBe('P')
  expect(container.querySelector('svg')).toBeNull()
})

test('the pattern stands after the words', () => {
  const { container } = render(<SectionTitle title="Team" pattern="orbital" titleAs="h3" />)
  expect(screen.getByRole('heading', { level: 3 }).textContent).toBe('Team')
  expect(container.querySelector('p')).toBeNull()
  const art = container.firstElementChild!.lastElementChild!
  expect([art.getAttribute('aria-hidden'), art.querySelector('svg') !== null]).toEqual(['true', true])
})

test('takes the props of its element', () => {
  const { container } = render(<SectionTitle title="Team" className="mine" hidden />)
  const element = container.firstElementChild as HTMLElement
  expect([element.hidden, element.classList.contains('mine')]).toEqual([true, true])
})
