import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { Tag } from './tag.tsx'

test('shows its words and passes native props', () => {
  render(<Tag className="mine" id="t">AgentOS</Tag>)
  const tag = screen.getByText('AgentOS')
  expect([tag.id, tag.tagName, tag.className.split(' ').at(-1)]).toEqual(['t', 'SPAN', 'mine'])
})

test('the overdue mark looks different from a plain tag', () => {
  render(<><Tag>Gateway</Tag><Tag overdue>Overdue 2 days</Tag></>)
  expect(screen.getByText('Overdue 2 days').className).not.toBe(screen.getByText('Gateway').className)
  expect(screen.getByText('Overdue 2 days').hasAttribute('overdue')).toBe(false)
})
