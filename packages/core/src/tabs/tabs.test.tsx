import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { expect, test, vi } from 'vitest'
import { Tabs } from './tabs.tsx'

const TABS = [
  { value: 'board', label: 'Board', content: <input aria-label="Filter" /> },
  { value: 'list', label: 'List', content: 'Rows' },
  { value: 'timeline', label: 'Timeline', content: 'Weeks' },
]
const selected = () => screen.getByRole('tab', { selected: true }).textContent

test('a named list of tabs, the first one open, and only its panel on the page', () => {
  render(<Tabs label="Task views" tabs={TABS} />)
  expect(screen.getByRole('tablist', { name: 'Task views' })).toBeTruthy()
  expect(selected()).toBe('Board')
  expect(screen.getByRole('tabpanel', { name: 'Board' })).toBeTruthy()
  expect(screen.queryByText('Rows')).toBe(null)
})

test('the arrow keys, Home and End switch without Enter', async () => {
  const onValueChange = vi.fn()
  render(<Tabs label="Task views" tabs={TABS} onValueChange={onValueChange} />)
  await userEvent.tab()
  for (const [key, name] of [['{ArrowRight}', 'List'], ['{End}', 'Timeline'], ['{Home}', 'Board'], ['{ArrowLeft}', 'Timeline']]) {
    await userEvent.keyboard(key!)
    expect([selected(), document.activeElement?.textContent]).toEqual([name, name])
  }
  expect(onValueChange.mock.calls).toEqual([['list'], ['timeline'], ['board'], ['timeline']])
  expect(screen.getByRole('tabpanel', { name: 'Timeline' }).textContent).toBe('Weeks')
})

test('defaultValue opens another tab, and value leaves the choice to the project', async () => {
  const { unmount } = render(<Tabs label="Task views" tabs={TABS} defaultValue="list" />)
  expect(selected()).toBe('List')
  unmount()
  const onValueChange = vi.fn()
  render(<Tabs label="Task views" tabs={TABS} value="list" onValueChange={onValueChange} />)
  await userEvent.click(screen.getByRole('tab', { name: 'Timeline' }))
  expect(onValueChange).toHaveBeenCalledWith('timeline')
  expect(selected()).toBe('List')
})

test('a value the project keeps follows the person, with one call for a press', async () => {
  const onValueChange = vi.fn()
  const Kept = () => {
    const [value, setValue] = useState('board')
    return <Tabs label="Task views" tabs={TABS} value={value} onValueChange={(next) => { onValueChange(next); setValue(next) }} />
  }
  render(<Kept />)
  await userEvent.click(screen.getByRole('tab', { name: 'List' }))
  expect([selected(), onValueChange.mock.calls]).toEqual(['List', [['list']]])
})
