import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { Button } from '../button/button.tsx'
import { Dialog } from '../dialog/dialog.tsx'
import { ButtonGroup } from './button-group.tsx'

test('is a group with a name, and passes native props, the class and the ref through', () => {
  let element: HTMLElement | null = null
  render(<ButtonGroup label="Files" className="mine" id="files" ref={(group) => { element = group }}><Button>Copy</Button></ButtonGroup>)
  const group = screen.getByRole('group', { name: 'Files' })
  expect([group.id, group.className.split(' ').at(-1), element]).toEqual(['files', 'mine', group])
})

test('a button in it takes the look and the size of the group', () => {
  render(<>
    <ButtonGroup label="a" size="sm"><Button variant="primary" size="lg">In</Button><Button size="sm">Also in</Button></ButtonGroup>
    <Button size="sm">Out</Button>
  </>)
  const [first, second, out] = screen.getAllByRole('button').map((button) => button.className)
  expect([first === second, first === out]).toEqual([true, false])
})

test('a dialog opened from it has ordinary buttons', async () => {
  render(<><ButtonGroup label="a"><Dialog defaultOpen title="Move" actions={<Button>In the dialog</Button>} /></ButtonGroup><Button>Out</Button></>)
  await screen.findByRole('dialog')
  const look = (text: string) => screen.getByText(text).closest('button')!.className
  expect(look('In the dialog')).toBe(look('Out'))
})
