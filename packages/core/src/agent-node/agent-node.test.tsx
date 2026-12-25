import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { AgentNode } from './agent-node.tsx'

const text = () => screen.getByTestId('node').textContent

test.each([['idle', 'Idle'], ['queued', 'Queued'], ['cancelled', 'Cancelled'], ['running', 'Running'], ['waiting', 'Waiting'], ['approval', 'Approval required'], ['done', 'Done'], ['failed', 'Failed'], ['offline', 'Offline']] as const)(
  'the state %s is said in words', (state, word) => {
    render(<AgentNode name="Research Agent" state={state} data-testid="node" />)
    expect(text()).toBe(`Research Agent ${word}`)
  })

test('a project puts its own word for the state', () => {
  render(<AgentNode name="Agent" state="done" stateLabel="Xong" data-testid="node" />)
  expect(text()).toBe('Agent Xong')
})

test.each([
  [{ detail: 'New lead' }, 'Trigger New lead'],
  [{ detail: 'Telegram', state: 'done' as const }, 'Trigger Telegram · Done'],
  [{}, 'Trigger'],
])('the second line holds the detail and never hides the state (%j)', (props, expected) => {
  const { container } = render(<AgentNode name="Trigger" data-testid="node" {...props} />)
  expect(text()).toBe(expected)
  expect(container.querySelector('small') !== null).toBe(expected !== 'Trigger')
})

test('the icon stands first, and the props of the box pass through', () => {
  render(<AgentNode name="Agent" icon={<svg data-testid="icon" />} data-testid="node" className="mine" hidden />)
  const node = screen.getByTestId('node')
  expect(node.firstElementChild?.firstElementChild).toBe(screen.getByTestId('icon'))
  expect([node.hidden, node.classList.contains('mine')]).toEqual([true, true])
})
