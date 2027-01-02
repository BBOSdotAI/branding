import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { expect, test } from 'vitest'
import { Badge } from './plain-badge.tsx'

test('each tone, look and size has its own class', () => {
  const classOf = (element: React.ReactElement) => render(element).container.firstElementChild!.className
  const classes = [<Badge>a</Badge>, <Badge tone="success">a</Badge>, <Badge tone="danger">a</Badge>, <Badge look="solid">a</Badge>, <Badge look="outline">a</Badge>, <Badge size="sm">a</Badge>].map(classOf)
  expect(new Set(classes).size).toBe(6)
})

test('passes native props, the class and the ref', () => {
  const ref = createRef<HTMLSpanElement>()
  render(<Badge ref={ref} className="mine" title="Since May">New</Badge>)
  const root = screen.getByText('New')
  expect([ref.current, root.title, root.className.split(' ').at(-1)]).toEqual([root, 'Since May', 'mine'])
})
