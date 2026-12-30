import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { expect, test } from 'vitest'
import { Avatar, initialsOf } from './avatar.tsx'

test('is an image with the name, and shows the initials while there is no picture', () => {
  render(<><Avatar name="Publish Agent" kind="agent" /><Avatar name="Lan Tran" src="/lan.png" /></>)
  expect(screen.getByRole('img', { name: 'Publish Agent' }).textContent).toBe('PA')
  expect(screen.getByRole('img', { name: 'Lan Tran' }).textContent).toBe('LT')
})

test.each([
  ['Nguyễn Văn An', 'NA'],
  ['@admin', 'A'],
  ['王小明', '王'],
  ['  Đỗ   Ánh ', 'ĐÁ'],
  ['Đỗ Ánh'.normalize('NFD'), 'ĐÁ'],
  ['R2 D2', 'RD'],
  ['…', ''],
])('%s gives %s', (name, initials) => {
  expect(initialsOf(name)).toBe(initials)
})

test('passes native props, the class and the ref', () => {
  const ref = createRef<HTMLSpanElement>()
  const { container } = render(<Avatar name="Lan Tran" ref={ref} aria-hidden className="mine" title="Lan" />)
  const root = container.firstElementChild as HTMLElement
  expect([ref.current, root.title, root.className.split(' ').at(-1)]).toEqual([root, 'Lan', 'mine'])
  expect(screen.queryByRole('img')).toBeNull()
})
