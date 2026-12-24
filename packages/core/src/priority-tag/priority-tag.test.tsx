import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { PriorityTag } from './priority-tag.tsx'

test('every priority says itself in words, never by colour alone', () => {
  const priorities = ['p0', 'p1', 'p2', 'p3'] as const
  render(<>{priorities.map((priority) => <PriorityTag key={priority} priority={priority} data-testid={priority} />)}</>)
  expect(priorities.map((priority) => screen.getByTestId(priority).textContent)).toEqual(['P0 Critical', 'P1 High', 'P2 Normal', 'P3 Low'])
})

test('a project puts its own words inside, and native props pass through', () => {
  render(<PriorityTag priority="p1" className="mine" id="p">P1 Cao</PriorityTag>)
  const tag = screen.getByText('P1 Cao')
  expect([tag.id, tag.tagName, tag.className.split(' ').at(-1)]).toEqual(['p', 'SPAN', 'mine'])
})
