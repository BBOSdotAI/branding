import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { PageHeader } from './page-header.tsx'

test('the title is the h1, with the note and the actions after it and the filters under it', () => {
  render(<PageHeader title="Run history" note="Example data" filters={<button type="button">All statuses</button>}><button type="button">Start a run</button></PageHeader>)
  const heading = screen.getByRole('heading', { level: 1, name: 'Run history' })
  const header = heading.closest('header')!
  expect(header.textContent).toBe('Run historyExample dataStart a runAll statuses')
  expect(screen.getByText('Example data').tagName).toBe('P')
  expect(header.lastElementChild!.textContent).toBe('All statuses')
})

test('nothing is drawn around what was not given', () => {
  const { container } = render(<PageHeader title="Tasks" note={false} filters={null}>{false}</PageHeader>)
  const header = container.firstElementChild!
  expect([header.children.length, header.firstElementChild!.children.length]).toEqual([1, 1])
})

test('titleAs puts the title one level down, where the page has its h1', () => {
  render(<PageHeader title="Sample" titleAs="h2" />)
  screen.getByRole('heading', { level: 2, name: 'Sample' })
})

test('takes the props of its element', () => {
  const { container } = render(<PageHeader title="Tasks" className="mine" hidden />)
  const header = container.firstElementChild as HTMLElement
  expect([header.hidden, header.classList.contains('mine')]).toEqual([true, true])
})
