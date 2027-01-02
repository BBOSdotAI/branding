import { render } from '@testing-library/react'
import { expect, test } from 'vitest'
import { AGENT_STATES, type AgentState } from './agent-state-styles.ts'
import { StatusMark } from './status-mark.tsx'

test('every state has the same two strokes, so that one can turn into the next, and says nothing to a screen reader', () => {
  const { container, rerender } = render(<StatusMark state="none" />)
  const mark = container.firstElementChild!
  const strokes = [...mark.children]
  const looks = new Set<string>()
  for (const state of Object.keys(AGENT_STATES) as AgentState[]) {
    rerender(<StatusMark state={state} />)
    expect([...mark.children]).toEqual(strokes)
    expect(mark.getAttribute('aria-hidden')).toBe('true')
    expect(mark.textContent).toBe('')
    looks.add(mark.outerHTML)
  }
  expect([strokes.length, looks.size]).toEqual([2, Object.keys(AGENT_STATES).length])
})
