import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { expect, test } from 'vitest'
import { Reveal } from './reveal.tsx'

test('each child in an element of its own, in order, and nothing for no child', () => {
  render(<Reveal data-testid="group"><p>One</p>{false}<p>Two</p>{null}three</Reveal>)
  expect([...screen.getByTestId('group').children].map((item) => [item.tagName, item.textContent])).toEqual([['DIV', 'One'], ['DIV', 'Two'], ['DIV', 'three']])
})

test('takes the props and the ref of its element', () => {
  const ref = createRef<HTMLDivElement>()
  render(<Reveal ref={ref} data-testid="group" className="mine" hidden><p>One</p></Reveal>)
  const group = screen.getByTestId('group')
  expect([group.className, group.hidden, ref.current === group]).toEqual(['mine', true, true])
})
