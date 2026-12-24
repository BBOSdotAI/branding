import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { Workflow, type WorkflowProps } from './workflow.tsx'

const agents = (count: number): WorkflowProps['agents'] => Array.from({ length: count }, (_, index) => ({ name: `Agent ${index + 1}` }))
const flow = (count: number) => render(<Workflow label="Lead intake" start={{ name: 'Trigger', detail: 'New lead' }} agents={agents(count)} end={{ name: 'Report' }} />).container
const lines = (container: HTMLElement, at: number) => [...container.querySelectorAll('svg[viewBox="0 0 100 100"]')[at].querySelectorAll('path')].map((path) => path.getAttribute('d'))

test('a named group: the start, a list of agents, the result', () => {
  const container = flow(3)
  expect(screen.getByRole('group', { name: 'Lead intake' }).textContent).toBe('Trigger New leadAgent 1Agent 2Agent 3Report')
  expect(screen.getAllByRole('listitem').map((item) => item.textContent)).toEqual(['Agent 1', 'Agent 2', 'Agent 3'])
  expect([...container.querySelectorAll('svg')].map((svg) => svg.getAttribute('aria-hidden'))).toEqual(['true', 'true'])
})

test('a line from the start to each agent, and from each to the result', () => {
  const container = flow(3)
  expect(lines(container, 0)).toEqual(['M0 50C50 50 50 16.67 100 16.67', 'M0 50H100', 'M0 50C50 50 50 83.33 100 83.33'])
  expect(lines(container, 1)).toEqual(['M0 16.67C50 16.67 50 50 100 50', 'M0 50H100', 'M0 83.33C50 83.33 50 50 100 50'])
})

test.each([[1, ['50']], [2, ['25', '75']], [6, ['8.33', '25', '41.67', '58.33', '75', '91.67']]])(
  '%i agents: each line ends at the height of its agent', (count, ends) => {
    expect(lines(flow(count), 0).map((d) => d!.split(/[ H]/).length === 3 ? '50' : d!.split(' ').at(-1))).toEqual(ends)
  })

test('takes the props of its frame', () => {
  render(<Workflow label="Flow" start={{ name: 'a' }} agents={[]} end={{ name: 'b' }} className="mine" hidden />)
  const group = screen.getByRole('group', { hidden: true })
  expect([group.hidden, group.classList.contains('mine')]).toEqual([true, true])
})
