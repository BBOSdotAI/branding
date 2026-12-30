import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'
import { CommandPalette, type CommandPaletteProps } from './command-palette.tsx'

const GROUPS = [
  { label: 'Actions', items: [{ id: 'create', label: 'Tạo công việc', keywords: 'đổi người, sync', shortcut: 'C' }, { id: 'assign', label: 'Đổi người làm', keywords: 'phân công' }] },
  { label: 'Tasks', items: [{ id: 'sync', label: 'MCP Sync Server', detail: 'TASK-031' }] },
]
const input = () => screen.getByRole('combobox')
const options = () => screen.queryAllByRole('option').map((option) => option.textContent)
const highlighted = () => document.querySelector('[role="option"][data-highlighted]')?.textContent
const gone = () => waitFor(() => expect(screen.queryByRole('dialog')).toBe(null))
const open = async (props: Partial<CommandPaletteProps> = {}) => {
  const onSelect = vi.fn()
  render(<><button>Page</button><CommandPalette groups={GROUPS} onSelect={onSelect} {...props} /></>)
  screen.getByRole('button', { name: 'Page' }).focus()
  await userEvent.keyboard('{Control>}k{/Control}')
  await screen.findByRole('dialog', { name: props.label ?? 'Commands' })
  await waitFor(() => expect(document.activeElement).toBe(input()))
  return onSelect
}

test.each([['Ctrl K', '{Control>}k{/Control}'], ['⌘K', '{Meta>}k{/Meta}'], ['Ctrl Shift caps', '{Control>}K{/Control}']])('%s opens it and closes it', async (_name, keys) => {
  render(<CommandPalette groups={GROUPS} onSelect={() => {}} />)
  expect(screen.queryByRole('dialog')).toBe(null)
  await userEvent.keyboard(keys)
  await screen.findByRole('dialog')
  await userEvent.keyboard(keys)
  await gone()
})

test('hotkey={false} leaves Ctrl K to the page, and so does a handler that took it first', async () => {
  const { unmount } = render(<CommandPalette groups={GROUPS} onSelect={() => {}} hotkey={false} />)
  await userEvent.keyboard('{Control>}k{/Control}')
  expect(screen.queryByRole('dialog')).toBe(null)
  unmount()
  render(<><input aria-label="Editor" onKeyDown={(event) => event.preventDefault()} /><CommandPalette groups={GROUPS} onSelect={() => {}} /></>)
  await userEvent.click(screen.getByRole('textbox'))
  await userEvent.keyboard('{Control>}k{/Control}')
  expect(screen.queryByRole('dialog')).toBe(null)
})

test.each([
  ['Escape', () => userEvent.keyboard('{Escape}')],
  ['the Esc key on screen', () => userEvent.click(screen.getByRole('button', { name: 'Close (Esc)' }))],
  ['a press outside', () => userEvent.click(document.querySelector<HTMLElement>('[role="presentation"][data-open]')!)],
])('%s closes it, and the focus goes back where it was', async (_name, close) => {
  const onSelect = await open()
  await close()
  await gone()
  await waitFor(() => expect(document.activeElement?.textContent).toBe('Page'))
  expect(onSelect).not.toHaveBeenCalled()
})

test('groups have names, the first command is highlighted, and the arrow keys move', async () => {
  await open()
  expect(screen.getByRole('group', { name: 'Actions' })).toBeTruthy()
  expect(screen.getByRole('group', { name: 'Tasks' })).toBeTruthy()
  await waitFor(() => expect(highlighted()).toBe('Tạo công việcC'))
  await userEvent.keyboard('{ArrowDown}')
  expect(highlighted()).toBe('Đổi người làm')
  await userEvent.keyboard('{ArrowUp}')
  expect(highlighted()).toBe('Tạo công việcC')
})

test.each([
  ['tao', ['Tạo công việcC']],
  ['DOI NGUOI', ['Đổi người làm', 'Tạo công việcC']],
  ['phan cong', ['Đổi người làm']],
  ['task-031', ['MCP Sync ServerTASK-031']],
  ['sync', ['MCP Sync ServerTASK-031', 'Tạo công việcC']],
])('typing %s finds by label and detail first, then by keywords, without case or accents', async (query, found) => {
  await open()
  await userEvent.type(input(), query)
  expect(options()).toEqual(found)
  await waitFor(() => expect(highlighted()).toBe(found[0]))
})

test('nothing found is said in words, and Enter does nothing', async () => {
  const onSelect = await open()
  await userEvent.type(input(), 'zzz')
  expect(options()).toEqual([])
  expect(screen.getByRole('status').textContent).toBe('No results')
  await userEvent.keyboard('{Enter}')
  expect(onSelect).not.toHaveBeenCalled()
})

test.each([
  ['Enter', () => userEvent.keyboard('{Enter}')],
  ['a click', () => userEvent.click(screen.getByRole('option', { name: /Tạo/ }))],
])('%s runs the command once, after the palette is closed', async (_name, run) => {
  const seen: boolean[] = []
  const onSelect = await open({ onSelect: vi.fn(() => { seen.push(!!document.querySelector('[role="dialog"]')) }) })
  await waitFor(() => expect(highlighted()).toBeTruthy())
  await run()
  await gone()
  expect(seen).toEqual([false])
  expect(onSelect).not.toHaveBeenCalled()
})

test('Space in an empty search is a space, not a command', async () => {
  const onSelect = await open()
  await userEvent.keyboard(' ')
  expect(onSelect).not.toHaveBeenCalled()
  expect(screen.getByRole('dialog')).toBeTruthy()
  expect(options()).toHaveLength(3)
})

test('Enter that only ends a word of an input method runs nothing', async () => {
  const onSelect = await open()
  await waitFor(() => expect(highlighted()).toBeTruthy())
  fireEvent.keyDown(input(), { key: 'Enter', keyCode: 229, which: 229, isComposing: true })
  expect(onSelect).not.toHaveBeenCalled()
  expect(screen.getByRole('dialog')).toBeTruthy()
})

test('a held Enter runs one command, and its repeats do not press what comes next', async () => {
  const pressed = vi.fn()
  const onSelect = vi.fn()
  render(<><button onKeyDown={(event) => { if (event.repeat) pressed() }}>Page</button><CommandPalette groups={GROUPS} onSelect={onSelect} /></>)
  screen.getByRole('button', { name: 'Page' }).focus()
  await userEvent.keyboard('{Control>}k{/Control}')
  await waitFor(() => expect(highlighted()).toBeTruthy())
  expect(fireEvent.keyDown(input(), { key: 'Enter', repeat: true })).toBe(false)
  expect(onSelect).not.toHaveBeenCalled()
  fireEvent.keyDown(input(), { key: 'Enter' })
  await gone()
  const page = screen.getByRole('button', { name: 'Page' })
  expect(fireEvent.keyDown(page, { key: 'Enter', repeat: true })).toBe(false)
  expect(pressed).not.toHaveBeenCalled()
  fireEvent.keyUp(page, { key: 'Enter' })
  expect(fireEvent.keyDown(page, { key: 'Enter' })).toBe(true)
  expect(onSelect.mock.calls).toEqual([['create']])
})

test.each([
  ['a heading', () => screen.getByText('Tasks')],
  ['the list beside the rows', () => screen.getByRole('listbox')],
  ['the search icon', () => document.querySelector('[role="dialog"] svg')!],
])('a press on %s leaves the focus in the search', async (_name, part) => {
  await open()
  await userEvent.click(part())
  expect(document.activeElement).toBe(input())
})

test('the second click of a double click runs nothing', async () => {
  const onSelect = await open()
  fireEvent.click(screen.getByRole('option', { name: /Tạo/ }), { detail: 2 })
  expect(onSelect).not.toHaveBeenCalled()
  expect((input() as HTMLInputElement).value).toBe('')
})

test('a command finds the focus already back where it was', async () => {
  const seen: unknown[] = []
  await open({ onSelect: () => seen.push(document.activeElement?.textContent) })
  await waitFor(() => expect(highlighted()).toBeTruthy())
  await userEvent.keyboard('{Enter}')
  expect(seen).toEqual(['Page'])
})

test('a label stored as separate letters and marks is found', async () => {
  await open({ groups: [{ label: 'Actions', items: [{ id: 'doi', label: 'Đổi người làm'.normalize('NFD') }] }] })
  await userEvent.type(input(), 'doi')
  expect(options()).toHaveLength(1)
})

test('a new opening starts with an empty search', async () => {
  await open()
  await userEvent.type(input(), 'sync')
  await userEvent.keyboard('{Escape}')
  await gone()
  await userEvent.keyboard('{Control>}k{/Control}')
  await screen.findByRole('dialog')
  expect([(input() as HTMLInputElement).value, options().length]).toEqual(['', 3])
})

test('open leaves the choice to the project, and the words and the trigger are props', async () => {
  const onOpenChange = vi.fn()
  const { rerender, unmount } = render(<CommandPalette groups={GROUPS} onSelect={() => {}} open={false} onOpenChange={onOpenChange} />)
  await userEvent.keyboard('{Control>}k{/Control}')
  expect(onOpenChange.mock.calls).toEqual([[true]])
  expect(screen.queryByRole('dialog')).toBe(null)
  rerender(<CommandPalette groups={GROUPS} onSelect={() => {}} open label="Lệnh" placeholder="Tìm" emptyLabel="Không có" closeLabel="Đóng" />)
  await screen.findByRole('dialog', { name: 'Lệnh' })
  expect(input().getAttribute('placeholder')).toBe('Tìm')
  expect(screen.getByRole('button', { name: 'Đóng (Esc)' })).toBeTruthy()
  await userEvent.type(input(), 'zzz')
  expect(screen.getByRole('status').textContent).toBe('Không có')
  unmount()
  render(<CommandPalette groups={GROUPS} onSelect={() => {}} trigger={<button>Search</button>} />)
  await userEvent.click(await screen.findByRole('button', { name: 'Search' }))
  await screen.findByRole('dialog')
})
