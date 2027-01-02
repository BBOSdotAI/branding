import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { expect, test } from 'vitest'
import { Progress } from './progress.tsx'

test.each([[64, 100, '64'], [1, 3, '33'], [150, 100, '100'], [-5, 100, '0'], [0, 0, '0']])('%s of %s is %s percent', (value, max, percent) => {
  render(<Progress label="Upload" value={value} max={max} />)
  const bar = screen.getByRole('progressbar', { name: 'Upload' })
  expect(bar.getAttribute('aria-valuenow')).toBe(percent)
  expect(bar.textContent).toBe(`Upload${percent}%`)
})

test.each(['bar', 'ring'] as const)('a %s without a value says no number', (look) => {
  render(<Progress label="Connecting" value={null} look={look} />)
  const bar = screen.getByRole('progressbar', { name: 'Connecting' })
  expect([bar.getAttribute('aria-valuenow'), bar.textContent]).toEqual([null, 'Connecting'])
})

test('an empty ring has no arc', () => {
  const { container } = render(<><Progress label="a" value={0} look="ring" /><Progress label="b" value={10} look="ring" /></>)
  expect([...container.querySelectorAll('svg')].map((svg) => svg.querySelectorAll('circle').length)).toEqual([1, 2])
})

test('passes native props, the class and the ref', () => {
  const ref = createRef<HTMLDivElement>()
  render(<Progress label="Upload" value={1} ref={ref} className="mine" id="up" hidden />)
  expect([ref.current!.id, ref.current!.hidden, ref.current!.className.split(' ').at(-1)]).toEqual(['up', true, 'mine'])
})
