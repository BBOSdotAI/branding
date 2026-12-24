import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { expect, test } from 'vitest'
import { Card } from './card.tsx'

test('is an article with the heading, the description, the content and the actions in that order', () => {
  render(<Card title="AgentOS" description="One place." actions={<button>Open</button>}>Body</Card>)
  const card = screen.getByRole('article')
  screen.getByRole('heading', { level: 3, name: 'AgentOS' })
  expect(card.textContent).toBe('AgentOSOne place.BodyOpen')
})

test('makes no empty element, and the heading level and the element can change', () => {
  const { container } = render(<><Card as="section">x</Card><Card title={false} description="" actions={[]} /><Card title="Plan" titleAs="h2" /></>)
  const [first, second] = container.children
  expect([first!.tagName, first!.children.length, second!.children.length]).toEqual(['SECTION', 0, 0])
  screen.getByRole('heading', { level: 2, name: 'Plan' })
})

test('native props, ref and class go to the card', () => {
  const ref = createRef<HTMLElement>()
  render(<Card ref={ref} className="mine" data-id="7">x</Card>)
  const card = screen.getByRole('article')
  expect(ref.current).toBe(card)
  expect([card.dataset.id, card.className.split(' ').at(-1)]).toEqual(['7', 'mine'])
})
