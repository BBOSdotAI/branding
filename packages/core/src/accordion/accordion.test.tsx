import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'
import { Accordion } from './accordion.tsx'

const items = [{ id: 'who', title: 'Who approves?', content: 'The admin.' }, { id: 'cost', title: 'What does it cost?', content: 'It depends.' }]
const open = () => screen.getAllByRole('button').map((button) => button.getAttribute('aria-expanded'))

test('opening one closes the other', async () => {
  render(<Accordion items={items} defaultOpen={['who']} />)
  expect(open()).toEqual(['true', 'false'])
  await userEvent.click(screen.getByRole('button', { name: 'What does it cost?' }))
  expect(open()).toEqual(['false', 'true'])
  await userEvent.keyboard('{Enter}')
  expect(open()).toEqual(['false', 'false'])
})

test('with multiple each opens by itself', async () => {
  render(<Accordion items={items} multiple />)
  for (const { title } of items) await userEvent.click(screen.getByRole('button', { name: title }))
  expect(open()).toEqual(['true', 'true'])
})

test('a closed row is on the page for the search of the browser, and the titles are headings', () => {
  const { container } = render(<Accordion items={items} titleAs="h2" className="mine" id="faq" />)
  expect(screen.getByText('The admin.').closest('[hidden]')!.getAttribute('hidden')).toBe('until-found')
  expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(2)
  const root = container.firstElementChild!
  expect([root.id, root.className.split(' ').at(-1)]).toEqual(['faq', 'mine'])
})
