import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { AgentCard } from './agent-card.tsx'

const link = <a href="#agent-3" className="router">Research Agent</a>
const points = () => screen.getByRole('article').querySelector('polygon')!.getAttribute('points')!.split(' ').length

test('says the name, the role and the state in words, and the name link is the one thing to tab to', () => {
  render(<AgentCard name={link} agentRole="specialist" state="running" />)
  const name = screen.getByRole('link', { name: 'Research Agent' })
  expect([name.parentElement?.tagName, name.className.split(' ').at(-1)]).toEqual(['H3', 'router'])
  expect(screen.getByRole('article').textContent).toBe('Research AgentSpecialistRunning')
  expect(screen.getByRole('article').querySelectorAll('a, button, [tabindex]')).toHaveLength(1)
})

test('the sides of the shape are the role and do not change with the state', () => {
  const sides = (['atomic', 'task', 'specialist', 'workflow', 'orchestrator'] as const).map((agentRole) => {
    const { unmount } = render(<AgentCard name="A" agentRole={agentRole} state="idle" />)
    const count = points()
    unmount()
    return count
  })
  expect(sides).toEqual([3, 4, 5, 6, 8])
  const { rerender } = render(<AgentCard name="A" agentRole="task" state="idle" />)
  rerender(<AgentCard name="A" agentRole="task" state="failed" />)
  expect(points()).toBe(4)
  expect(screen.getByRole('article').querySelector('svg')!.getAttribute('aria-hidden')).toBe('true')
})

test('a plain name has no link, and a project puts its own words', () => {
  render(<AgentCard name="Lookup Agent" agentRole="atomic" state="idle" roleLabel="Đơn" stateLabel="Rảnh" titleAs="h2" />)
  screen.getByRole('heading', { level: 2, name: 'Lookup Agent' })
  expect(screen.queryByRole('link')).toBeNull()
  expect(screen.getByRole('article').textContent).toBe('Lookup AgentĐơnRảnh')
})
