import { render } from '@testing-library/react'
import { expect, test } from 'vitest'
import { useMorph } from './use-morph.ts'

function Line({ heights, exact }: { heights: (number | null)[]; exact: [string, string] }) {
  const { line, dot } = useMorph(heights, 100, exact)
  return <svg><path ref={line} d={exact[0]} style={{ transitionDuration: '10s' }} /><path ref={dot} d={exact[1]} /></svg>
}
const paths = (container: HTMLElement) => [...container.querySelectorAll('path')].map((path) => path.getAttribute('d'))

test('a gap that comes while the line still moves leaves both paths exact', () => {
  const { container, rerender } = render(<Line heights={[0, 0]} exact={['A', 'dot 0']} />)
  rerender(<Line heights={[50, 50]} exact={['B', 'dot 50']} />)
  expect(paths(container)[1]).toBe('M100 0.00h.01')
  rerender(<Line heights={[null, 20, 50]} exact={['C', 'dot 50']} />)
  expect(paths(container)).toEqual(['C', 'dot 50'])
})
